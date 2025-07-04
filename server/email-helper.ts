import nodemailer from 'nodemailer';
import { 
  createContactFormNotificationEmail, 
  createContactFormConfirmationEmail,
  createLeadFormNotificationEmail,
  createLeadFormConfirmationEmail,
  createDeveloperFormNotificationEmail,
  createDeveloperFormConfirmationEmail,
  createDemoRequestNotificationEmail,
  createDemoRequestConfirmationEmail
} from './email-templates';

interface EmailConfig {
  host: string;
  port: number;
  secure: boolean;
  auth: {
    user: string;
    pass: string;
  };
}

interface EmailData {
  from: string;
  to: string;
  subject: string;
  text: string;
  html?: string;
}

// Create reusable transporter object using the default SMTP transport
let transporter: nodemailer.Transporter | null = null;

function createTransporter(): nodemailer.Transporter {
  const port = parseInt(process.env.SMTP_PORT || '587');
  const config: EmailConfig = {
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: port,
    secure: process.env.SMTP_SECURE === 'true' || port === 465, // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER || '',
      pass: process.env.SMTP_PASS || '',
    },
  };

  return nodemailer.createTransport(config);
}

export async function sendEmail(emailData: EmailData): Promise<boolean> {
  try {
    // Check if SMTP is configured
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.log('SMTP not configured. Email would be sent:', emailData);
      return true; // Return success for development
    }

    if (!transporter) {
      transporter = createTransporter();
    }

    // Send mail with defined transport object
    const info = await transporter.sendMail(emailData);
    console.log('Message sent: %s', info.messageId);
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
}

export async function sendContactFormEmail(formData: {
  name: string;
  email: string;
  company?: string;
  message: string;
}): Promise<boolean> {
  // Email to the company
  const companyEmailData: EmailData = {
    from: process.env.SMTP_FROM || process.env.SMTP_USER || 'noreply@onsat.com',
    to: process.env.CONTACT_EMAIL || 'contact@onsat.com',
    subject: `🚨 New Contact Inquiry from ${formData.name}`,
    text: `New contact form submission from ${formData.name} (${formData.email})`,
    html: createContactFormNotificationEmail(formData)
  };

  // Confirmation email to the user
  const userEmailData: EmailData = {
    from: process.env.SMTP_FROM || process.env.SMTP_USER || 'noreply@onsat.com',
    to: formData.email,
    subject: 'Thank you for contacting onSAT - We will respond within 24 hours',
    text: `Dear ${formData.name}, thank you for contacting onSAT. We will respond within 24 hours.`,
    html: createContactFormConfirmationEmail(formData)
  };

  try {
    // Send both emails
    const companyEmailResult = await sendEmail(companyEmailData);
    const userEmailResult = await sendEmail(userEmailData);
    
    return companyEmailResult && userEmailResult;
  } catch (error) {
    console.error('Error sending contact form emails:', error);
    return false;
  }
}

export async function sendLeadFormEmail(formData: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  role: string;
  fleetSize: string;
  message?: string;
}): Promise<boolean> {
  // Email to the company
  const companyEmailData: EmailData = {
    from: process.env.SMTP_FROM || process.env.SMTP_USER || 'noreply@onsat.com',
    to: process.env.CONTACT_EMAIL || 'contact@onsat.com',
    subject: `🎯 High Priority Lead: ${formData.firstName} ${formData.lastName} from ${formData.company}`,
    text: `New qualified lead from ${formData.firstName} ${formData.lastName} at ${formData.company}`,
    html: createLeadFormNotificationEmail(formData)
  };

  // Confirmation email to the user
  const userEmailData: EmailData = {
    from: process.env.SMTP_FROM || process.env.SMTP_USER || 'noreply@onsat.com',
    to: formData.email,
    subject: 'Welcome to onSAT - Our expert will contact you within 1 hour',
    text: `Dear ${formData.firstName}, welcome to onSAT! Our expert will contact you within 1 hour.`,
    html: createLeadFormConfirmationEmail(formData)
  };

  try {
    // Send both emails
    const companyEmailResult = await sendEmail(companyEmailData);
    const userEmailResult = await sendEmail(userEmailData);
    
    return companyEmailResult && userEmailResult;
  } catch (error) {
    console.error('Error sending lead form emails:', error);
    return false;
  }
}

export async function sendDeveloperFormEmail(formData: {
  name: string;
  email: string;
  company?: string;
  message: string;
}): Promise<boolean> {
  // Notification email to the company
  const companyEmailData: EmailData = {
    from: process.env.SMTP_FROM || process.env.SMTP_USER || 'noreply@onsat.com',
    to: process.env.CONTACT_EMAIL || 'dev@myonsat.com',
    subject: `🚀 New Developer API Inquiry from ${formData.name}`,
    text: `New developer API inquiry from ${formData.name} at ${formData.company}`,
    html: createDeveloperFormNotificationEmail(formData)
  };

  // Confirmation email to the developer
  const userEmailData: EmailData = {
    from: process.env.SMTP_FROM || process.env.SMTP_USER || 'noreply@onsat.com',
    to: formData.email,
    subject: 'Welcome to onSAT Developer Program - API Access Coming Soon!',
    text: `Dear ${formData.name}, welcome to the onSAT Developer Program! Our team will contact you within 4 hours with API documentation and access keys.`,
    html: createDeveloperFormConfirmationEmail(formData)
  };

  try {
    // Send both emails
    const companyEmailResult = await sendEmail(companyEmailData);
    const userEmailResult = await sendEmail(userEmailData);
    
    return companyEmailResult && userEmailResult;
  } catch (error) {
    console.error('Error sending developer form emails:', error);
    return false;
  }
}

export async function sendDemoRequestEmail(formData: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  jobTitle: string;
  fleetSize: string;
  vehicleTypes: string[];
  industry: string;
  currentSolution?: string;
  country: string;
  operatingRegions: string[];
  primaryChallenges: string[];
  specificRequirements?: string;
  timeframe: string;
  budget: string;
  demoType: string;
  preferredDate: string;
  specificFeatures?: string;
  additionalInfo?: string;
  marketingConsent: boolean;
}): Promise<boolean> {
  // Email to the company
  const companyEmailData: EmailData = {
    from: process.env.SMTP_FROM || process.env.SMTP_USER || 'noreply@onsat.com',
    to: process.env.CONTACT_EMAIL || 'info@myonsat.com',
    subject: `🎯 Demo Request: ${formData.company} (${formData.fleetSize} fleet) - ${formData.industry}`,
    text: `New demo request from ${formData.firstName} ${formData.lastName} at ${formData.company}`,
    html: createDemoRequestNotificationEmail(formData)
  };

  // Confirmation email to the user
  const userEmailData: EmailData = {
    from: process.env.SMTP_FROM || process.env.SMTP_USER || 'noreply@onsat.com',
    to: formData.email,
    subject: 'Your onSAT Demo Request Confirmed - We\'ll Contact You Within 24 Hours',
    text: `Dear ${formData.firstName}, thank you for requesting an onSAT demo! Our team will contact you within 24 hours to schedule your personalized demonstration.`,
    html: createDemoRequestConfirmationEmail(formData)
  };

  try {
    // Send both emails
    const companyEmailResult = await sendEmail(companyEmailData);
    const userEmailResult = await sendEmail(userEmailData);
    
    return companyEmailResult && userEmailResult;
  } catch (error) {
    console.error('Error sending demo request emails:', error);
    return false;
  }
}