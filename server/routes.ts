import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import fetch from "node-fetch";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form route
  app.post("/api/contact", async (req, res) => {
    try {
      // Validate form data
      const contactSchema = z.object({
        name: z.string().min(2),
        email: z.string().email(),
        company: z.string().optional(),
        message: z.string().min(10),
      });

      const validatedData = contactSchema.parse(req.body);
      
      // In a real app, you might want to save this to a database
      // or send an email. For now, we'll just log it.
      console.log("Contact form submission:", validatedData);
      
      // Return a success response
      res.status(200).json({ 
        success: true, 
        message: "Contact form submitted successfully" 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          success: false, 
          message: "Invalid form data", 
          errors: error.errors 
        });
      }
      
      res.status(500).json({ 
        success: false, 
        message: "An error occurred while processing your request" 
      });
    }
  });

  // Zoho CRM Lead Form Submission
  app.post("/api/zoho/lead", async (req, res) => {
    try {
      // Validate form data
      const leadSchema = z.object({
        firstName: z.string().min(2, "First name is required"),
        lastName: z.string().min(2, "Last name is required"),
        email: z.string().email("Invalid email address"),
        phone: z.string().min(10, "Phone number must be at least 10 digits"),
        company: z.string().min(2, "Company name is required"),
        role: z.string().min(1, "Please select your role"),
        fleetSize: z.string().min(1, "Please select your fleet size"),
        message: z.string().optional(),
      });

      const formData = leadSchema.parse(req.body);
      
      // Log the received form data
      console.log("Received lead form submission:", formData);

      // Check if we have Zoho credentials
      const zohoClientId = process.env.ZOHO_CLIENT_ID;
      const zohoClientSecret = process.env.ZOHO_CLIENT_SECRET;
      const zohoRefreshToken = process.env.ZOHO_REFRESH_TOKEN;

      if (!zohoClientId || !zohoClientSecret || !zohoRefreshToken) {
        // If credentials aren't available, return a mock success response
        console.log("Zoho CRM credentials not configured. Form data captured but not sent to Zoho.");
        return res.json({ 
          success: true, 
          message: "Form submitted successfully (dev mode - not sent to Zoho)",
          data: formData 
        });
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
        console.error("Failed to get Zoho access token:", await tokenResponse.text());
        return res.status(500).json({ 
          success: false, 
          message: "Failed to authenticate with Zoho CRM" 
        });
      }

      const tokenData = await tokenResponse.json() as { access_token: string };
      const accessToken = tokenData.access_token;

      // Prepare the lead data for Zoho CRM
      const leadData = {
        data: [
          {
            First_Name: formData.firstName,
            Last_Name: formData.lastName,
            Email: formData.email,
            Phone: formData.phone,
            Company: formData.company,
            Title: formData.role, // Using role as Title
            Description: formData.message || "Submitted via website onboarding form",
            Lead_Source: "Website",
            // Add custom field for fleet size - replace field_name with actual Zoho custom field name
            Fleet_Size: formData.fleetSize 
          }
        ],
        trigger: ["approval", "workflow", "blueprint"]
      };

      // Send the lead to Zoho CRM
      const zohoResponse = await fetch('https://www.zohoapis.com/crm/v2/Leads', {
        method: 'POST',
        headers: {
          'Authorization': `Zoho-oauthtoken ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(leadData)
      });

      if (!zohoResponse.ok) {
        console.error("Failed to create lead in Zoho:", await zohoResponse.text());
        return res.status(500).json({ 
          success: false, 
          message: "Failed to create lead in Zoho CRM" 
        });
      }

      const zohoData = await zohoResponse.json();
      
      return res.json({ 
        success: true, 
        message: "Lead created successfully in Zoho CRM",
        data: zohoData
      });
      
    } catch (error) {
      console.error("Error processing Zoho lead submission:", error);
      
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          success: false, 
          message: "Invalid form data", 
          errors: error.errors 
        });
      }
      
      return res.status(500).json({ 
        success: false, 
        message: "An error occurred while processing your request" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
