import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import fetch from "node-fetch";
import { getZohoAccessToken, createZohoLead } from "./zoho-helper";
import { sendContactFormEmail } from "./email-helper";

export async function registerRoutes(app: Express): Promise<Server> {
  console.log("Registering API routes...");
  
  // Test route for SMTP email
  app.post("/api/test-email", async (req, res) => {
    console.log("Test email endpoint hit with body:", req.body);
    try {
      const { to } = req.body;
      if (!to) {
        return res.status(400).json({ success: false, message: "Email address is required" });
      }

      const testEmailData = {
        name: "SMTP Test",
        email: to,
        company: "onSAT Test",
        message: "This is a test email to verify SMTP configuration is working correctly."
      };

      const emailSent = await sendContactFormEmail(testEmailData);
      
      if (emailSent) {
        return res.json({ 
          success: true, 
          message: `Test email sent successfully to ${to}` 
        });
      } else {
        return res.status(500).json({ 
          success: false, 
          message: "Failed to send test email. Please check SMTP configuration." 
        });
      }
    } catch (error) {
      console.error("Error sending test email:", error);
      return res.status(500).json({ 
        success: false, 
        message: "Error sending test email",
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Test route for Zoho token
  app.get("/api/zoho/test-token", async (req, res) => {
    try {
      console.log("Testing Zoho token...");
      const token = await getZohoAccessToken();
      console.log("Zoho token result:", !!token);
      
      if (token) {
        console.log("Zoho token test successful, returning success response");
        return res.json({ success: true, message: "Zoho authentication successful" });
      } else {
        console.log("Zoho token not received, returning error response");
        return res.status(500).json({ success: false, message: "Failed to get Zoho access token" });
      }
    } catch (error) {
      console.error("Error testing Zoho token:", error);
      return res.status(500).json({ success: false, message: "Error testing Zoho token" });
    }
  });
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
      
      console.log("Contact form submission:", validatedData);
      
      // Send email notification
      let emailSent = false;
      try {
        emailSent = await sendContactFormEmail(validatedData);
        if (emailSent) {
          console.log("Contact form emails sent successfully");
        } else {
          console.log("Failed to send contact form emails");
        }
      } catch (emailError) {
        console.error("Error sending contact form emails:", emailError);
      }
      
      // Try to create a lead in Zoho CRM
      let zohoCreated = false;
      try {
        const accessToken = await getZohoAccessToken();
        
        if (accessToken && validatedData.name && validatedData.email) {
          // Split name into first and last name
          const nameParts = validatedData.name.trim().split(' ');
          const firstName = nameParts[0] || '';
          const lastName = nameParts.slice(1).join(' ') || 'Contact';
          
          // Prepare the lead data for Zoho CRM
          const leadData = {
            First_Name: firstName,
            Last_Name: lastName,
            Email: validatedData.email,
            Company: validatedData.company || 'Contact Form Submission',
            Description: validatedData.message,
            Lead_Source: "Website Contact Form"
          };

          const zohoResponse = await createZohoLead(leadData);
          console.log("Created lead in Zoho CRM:", zohoResponse);
          zohoCreated = true;
        }
      } catch (zohoError) {
        console.error("Failed to create Zoho lead from contact form:", zohoError);
      }
      
      // Return appropriate success message
      let message = "Your message has been received. Our team will get back to you soon.";
      if (emailSent && zohoCreated) {
        message = "Your message has been sent successfully. You should receive a confirmation email shortly.";
      } else if (emailSent) {
        message = "Your message has been sent successfully. You should receive a confirmation email shortly.";
      }
      
      res.status(200).json({ 
        success: true, 
        message 
      });
    } catch (error) {
      console.error("Contact form error:", error);
      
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

      // Test the token refresh function
      const accessToken = await getZohoAccessToken();
      
      if (!accessToken) {
        console.error("Failed to get Zoho access token");
        return res.status(500).json({ 
          success: false, 
          message: "Failed to authenticate with Zoho CRM" 
        });
      }

      // Prepare the lead data for Zoho CRM
      const leadData = {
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
      };

      try {
        // Create the lead in Zoho CRM
        const zohoData = await createZohoLead(leadData);
        
        return res.json({ 
          success: true, 
          message: "Lead created successfully in Zoho CRM",
          data: zohoData
        });
      } catch (zohoError) {
        console.error("Error creating lead in Zoho:", zohoError);
        return res.status(500).json({ 
          success: false, 
          message: "Failed to create lead in Zoho CRM" 
        });
      }
      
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
