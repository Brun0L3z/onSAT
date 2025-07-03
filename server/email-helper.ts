import nodemailer from 'nodemailer';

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
  const { name, email, company, message } = formData;
  
  // Email to the company
  const companyEmailData: EmailData = {
    from: process.env.SMTP_FROM || process.env.SMTP_USER || 'noreply@onsat.com',
    to: process.env.CONTACT_EMAIL || 'contact@onsat.com',
    subject: `New Contact Form Submission from ${name}`,
    text: `
New contact form submission:

Name: ${name}
Email: ${email}
Company: ${company || 'Not provided'}

Message:
${message}

Sent from onSAT website contact form.
    `,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Company:</strong> ${company || 'Not provided'}</p>
      <h3>Message:</h3>
      <p>${message.replace(/\n/g, '<br>')}</p>
      <hr>
      <p><em>Sent from onSAT website contact form</em></p>
    `
  };

  // Confirmation email to the user
  const userEmailData: EmailData = {
    from: process.env.SMTP_FROM || process.env.SMTP_USER || 'noreply@onsat.com',
    to: email,
    subject: 'Thank you for contacting onSAT',
    text: `
Dear ${name},

Thank you for contacting onSAT. We have received your message and will get back to you as soon as possible.

Your message:
${message}

Best regards,
The onSAT Team
    `,
    html: `
      <h2>Thank you for contacting onSAT</h2>
      <p>Dear ${name},</p>
      <p>Thank you for contacting onSAT. We have received your message and will get back to you as soon as possible.</p>
      <h3>Your message:</h3>
      <p>${message.replace(/\n/g, '<br>')}</p>
      <br>
      <p>Best regards,<br>The onSAT Team</p>
    `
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