import fetch from "node-fetch";

// Define interfaces for Zoho API responses
interface ZohoTokenResponse {
  access_token?: string;
  error?: string;
  [key: string]: any;
}

// Function to refresh and get a Zoho access token
export async function getZohoAccessToken(): Promise<string | null> {
  try {
    // Check if we have Zoho credentials
    const zohoClientId = process.env.ZOHO_CLIENT_ID;
    const zohoClientSecret = process.env.ZOHO_CLIENT_SECRET;
    const zohoRefreshToken = process.env.ZOHO_REFRESH_TOKEN;

    console.log("Zoho Client ID exists:", !!zohoClientId);
    console.log("Zoho Client Secret exists:", !!zohoClientSecret);
    console.log("Zoho Refresh Token exists:", !!zohoRefreshToken);

    if (!zohoClientId || !zohoClientSecret || !zohoRefreshToken) {
      console.log("Missing Zoho credentials. Please set ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, and ZOHO_REFRESH_TOKEN environment variables.");
      return null;
    }

    // Show partial values for debugging (be careful not to expose full secrets)
    const maskedClientId = zohoClientId.substring(0, 4) + '...' + zohoClientId.substring(zohoClientId.length - 4);
    const maskedRefreshToken = zohoRefreshToken.substring(0, 4) + '...' + zohoRefreshToken.substring(zohoRefreshToken.length - 4);
    console.log("Using Zoho Client ID:", maskedClientId);
    console.log("Using Zoho Refresh Token:", maskedRefreshToken);

    // Get fresh access token using refresh token
    console.log("Attempting to get Zoho access token...");
    const tokenResponse = await fetch('https://accounts.zoho.com/oauth/v2/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        refresh_token: zohoRefreshToken,
        client_id: zohoClientId,
        client_secret: zohoClientSecret,
        grant_type: 'refresh_token'
      }).toString()
    });

    console.log("Zoho token response status:", tokenResponse.status);

    if (!tokenResponse.ok) {
      const errorText = await tokenResponse.text();
      console.error("Failed to get Zoho access token. Status:", tokenResponse.status);
      console.error("Error details:", errorText);
      return null;
    }

    const tokenData = await tokenResponse.json() as ZohoTokenResponse;
    console.log("Zoho token response data:", JSON.stringify(tokenData));
    
    if (tokenData && tokenData.access_token) {
      console.log("Successfully obtained Zoho access token:", tokenData.access_token.substring(0, 5) + '...');
      return tokenData.access_token;
    } else {
      console.log("Zoho token response does not contain access_token:", JSON.stringify(tokenData));
      return null;
    }
  } catch (error) {
    console.error("Error refreshing Zoho token:", error);
    return null;
  }
}

// Function to create a lead in Zoho CRM
export async function createZohoLead(leadData: any): Promise<any> {
  try {
    console.log("Getting Zoho access token for lead creation...");
    const accessToken = await getZohoAccessToken();
    
    if (!accessToken) {
      console.error("Failed to get access token for lead creation");
      throw new Error("Failed to get Zoho access token");
    }
    
    console.log("Preparing lead data payload for Zoho CRM");
    const payload = {
      data: [leadData],
      trigger: ["approval", "workflow", "blueprint"]
    };
    
    console.log("Sending lead data to Zoho CRM API...");
    const zohoResponse = await fetch('https://www.zohoapis.com/crm/v2/Leads', {
      method: 'POST',
      headers: {
        'Authorization': `Zoho-oauthtoken ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload)
    });

    console.log("Zoho CRM API response status:", zohoResponse.status);
    
    if (!zohoResponse.ok) {
      const errorText = await zohoResponse.text();
      console.error("Error response from Zoho CRM API:", errorText);
      throw new Error(`Failed to create lead in Zoho: ${errorText}`);
    }

    const responseData = await zohoResponse.json();
    console.log("Lead successfully created in Zoho CRM");
    return responseData;
  } catch (error) {
    console.error("Error creating Zoho lead:", error);
    throw error;
  }
}