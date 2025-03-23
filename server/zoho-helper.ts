import fetch from "node-fetch";

// Function to refresh and get a Zoho access token
export async function getZohoAccessToken(): Promise<string | null> {
  try {
    // Check if we have Zoho credentials
    const zohoClientId = process.env.ZOHO_CLIENT_ID;
    const zohoClientSecret = process.env.ZOHO_CLIENT_SECRET;
    const zohoRefreshToken = process.env.ZOHO_REFRESH_TOKEN;

    if (!zohoClientId || !zohoClientSecret || !zohoRefreshToken) {
      console.log("Missing Zoho credentials. Please set ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, and ZOHO_REFRESH_TOKEN environment variables.");
      return null;
    }

    // Get fresh access token using refresh token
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

    if (!tokenResponse.ok) {
      const errorText = await tokenResponse.text();
      console.error("Failed to get Zoho access token:", errorText);
      return null;
    }

    const tokenData = await tokenResponse.json() as { access_token: string };
    return tokenData.access_token;
  } catch (error) {
    console.error("Error refreshing Zoho token:", error);
    return null;
  }
}

// Function to create a lead in Zoho CRM
export async function createZohoLead(leadData: any): Promise<any> {
  try {
    const accessToken = await getZohoAccessToken();
    
    if (!accessToken) {
      throw new Error("Failed to get Zoho access token");
    }
    
    const payload = {
      data: [leadData],
      trigger: ["approval", "workflow", "blueprint"]
    };
    
    const zohoResponse = await fetch('https://www.zohoapis.com/crm/v2/Leads', {
      method: 'POST',
      headers: {
        'Authorization': `Zoho-oauthtoken ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload)
    });

    if (!zohoResponse.ok) {
      const errorText = await zohoResponse.text();
      throw new Error(`Failed to create lead in Zoho: ${errorText}`);
    }

    return await zohoResponse.json();
  } catch (error) {
    console.error("Error creating Zoho lead:", error);
    throw error;
  }
}