import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import fetch from "node-fetch";
import { getZohoAccessToken, createZohoLead } from "./zoho-helper";
import { sendContactFormEmail, sendLeadFormEmail, sendDeveloperFormEmail, sendDemoRequestEmail } from "./email-helper";

export async function registerRoutes(app: Express): Promise<Server> {
  console.log("Registering API routes...");
  
  // Test route for sample emails
  app.post("/api/test-samples", async (req, res) => {
    console.log("Sending sample emails...");
    try {
      const { to } = req.body;
      if (!to) {
        return res.status(400).json({ success: false, message: "Email address is required" });
      }

      // Sample contact form email
      const contactSample = {
        name: "John Smith",
        email: to,
        company: "ABC Logistics Corp",
        message: "We are interested in implementing a comprehensive fleet management solution for our 50+ delivery trucks. We need real-time tracking, fuel monitoring, and driver behavior analytics. Please provide more information about your services and pricing."
      };

      // Sample lead form email
      const leadSample = {
        firstName: "Sarah",
        lastName: "Johnson",
        email: to,
        phone: "+1 555 987 6543",
        company: "Global Transport Solutions",
        role: "Fleet Operations Manager",
        fleetSize: "100-500 vehicles",
        message: "Looking to upgrade our current fleet management system. Interested in satellite tracking capabilities for international routes and comprehensive analytics dashboard for our executive team."
      };

      const contactEmailResult = await sendContactFormEmail(contactSample);
      const leadEmailResult = await sendLeadFormEmail(leadSample);
      
      return res.json({ 
        success: true, 
        message: `Sample emails sent successfully to ${to}`,
        results: {
          contactForm: contactEmailResult,
          leadForm: leadEmailResult
        }
      });
    } catch (error) {
      console.error("Error sending sample emails:", error);
      return res.status(500).json({ 
        success: false, 
        message: "Error sending sample emails",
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

      // Send email notification
      let emailSent = false;
      try {
        emailSent = await sendLeadFormEmail(formData);
        if (emailSent) {
          console.log("Lead form emails sent successfully");
        } else {
          console.log("Failed to send lead form emails");
        }
      } catch (emailError) {
        console.error("Error sending lead form emails:", emailError);
      }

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
        
        let message = "Thank you for your interest! Our expert will contact you within 1 hour.";
        if (emailSent) {
          message = "Thank you! You should receive a confirmation email shortly. Our expert will contact you within 1 hour.";
        }
        
        return res.json({ 
          success: true, 
          message,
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

  // Developer Form Submission
  app.post("/api/developer", async (req, res) => {
    try {
      // Validate form data
      const developerSchema = z.object({
        name: z.string().min(2, "Name is required"),
        email: z.string().email("Invalid email address"),
        company: z.string().optional(),
        message: z.string().min(10, "Please provide more details about your integration needs"),
      });

      const formData = developerSchema.parse(req.body);
      console.log("Developer form submission:", formData);

      // Send emails
      const emailSent = await sendDeveloperFormEmail(formData);
      console.log("Developer form emails sent successfully");

      if (emailSent) {
        res.status(200).json({ 
          success: true, 
          message: "Thank you for your interest in our API! You should receive a confirmation email shortly. Our developer relations team will contact you within 4 hours." 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "An error occurred while sending the email. Please try again." 
        });
      }
    } catch (error) {
      console.error("Developer form error:", error);
      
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

  // Demo Request Submission
  app.post("/api/demo-request", async (req, res) => {
    try {
      // Validate form data
      const demoRequestSchema = z.object({
        firstName: z.string().min(2, "First name is required"),
        lastName: z.string().min(2, "Last name is required"),
        email: z.string().email("Invalid email address"),
        phone: z.string().min(10, "Phone number is required"),
        company: z.string().min(2, "Company name is required"),
        jobTitle: z.string().min(2, "Job title is required"),
        fleetSize: z.string().min(1, "Fleet size is required"),
        vehicleTypes: z.array(z.string()).min(1, "At least one vehicle type is required"),
        industry: z.string().min(1, "Industry is required"),
        currentSolution: z.string().optional(),
        country: z.string().min(1, "Country is required"),
        operatingRegions: z.array(z.string()).min(1, "At least one operating region is required"),
        primaryChallenges: z.array(z.string()).min(1, "At least one challenge is required"),
        specificRequirements: z.string().optional(),
        timeframe: z.string().min(1, "Timeframe is required"),
        budget: z.string().min(1, "Budget range is required"),
        demoType: z.string().min(1, "Demo type is required"),
        preferredDate: z.string().min(1, "Preferred date is required"),
        specificFeatures: z.string().optional(),
        additionalInfo: z.string().optional(),
        marketingConsent: z.boolean().default(false)
      });

      const formData = demoRequestSchema.parse(req.body);
      console.log("Demo request submission:", formData);

      // Send emails
      const emailSent = await sendDemoRequestEmail(formData);
      console.log("Demo request emails sent successfully");

      if (emailSent) {
        res.status(200).json({ 
          success: true, 
          message: "Thank you for your demo request! You should receive a confirmation email shortly. Our team will contact you within 24 hours to schedule your personalized demo." 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "An error occurred while sending the email. Please try again." 
        });
      }
    } catch (error) {
      console.error("Demo request error:", error);
      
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

  // Agent authentication routes
  const agentLoginSchema = z.object({
    agentNumber: z.string().min(1, "Agent number is required")
  });

  app.post("/api/agent/login", async (req, res) => {
    try {
      const { agentNumber } = agentLoginSchema.parse(req.body);
      
      // Validate the agent number
      const agent = await storage.validateAgent(agentNumber);
      
      if (!agent) {
        return res.status(401).json({
          success: false,
          message: "Invalid agent number or agent is not active"
        });
      }

      // Create a session
      const sessionId = `agent_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours from now
      
      const session = await storage.createAgentSession({
        sessionId,
        agentNumber,
        expiresAt
      });

      return res.json({
        success: true,
        message: "Agent authenticated successfully",
        sessionId: session.sessionId
      });
      
    } catch (error) {
      console.error("Agent login error:", error);
      
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          success: false,
          message: "Invalid request data",
          errors: error.errors
        });
      }
      
      return res.status(500).json({
        success: false,
        message: "An error occurred during authentication"
      });
    }
  });

  app.post("/api/agent/verify", async (req, res) => {
    try {
      const { sessionId } = req.body;
      
      if (!sessionId) {
        return res.status(400).json({
          success: false,
          message: "Session ID is required"
        });
      }

      const session = await storage.getValidAgentSession(sessionId);
      
      if (!session) {
        return res.status(401).json({
          success: false,
          message: "Invalid or expired session"
        });
      }

      return res.json({
        success: true,
        message: "Session is valid",
        agentNumber: session.agentNumber
      });
      
    } catch (error) {
      console.error("Agent verify error:", error);
      return res.status(500).json({
        success: false,
        message: "An error occurred during verification"
      });
    }
  });

  app.post("/api/agent/logout", async (req, res) => {
    try {
      const { sessionId } = req.body;
      
      if (sessionId) {
        await storage.deleteAgentSession(sessionId);
      }

      return res.json({
        success: true,
        message: "Logged out successfully"
      });
      
    } catch (error) {
      console.error("Agent logout error:", error);
      return res.status(500).json({
        success: false,
        message: "An error occurred during logout"
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
