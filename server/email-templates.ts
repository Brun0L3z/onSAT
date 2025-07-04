export const EMAIL_STYLES = `
  <style>
    body { 
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
      line-height: 1.6; 
      color: #333; 
      margin: 0; 
      padding: 0;
      background-color: #f4f4f4;
    }
    .container { 
      max-width: 600px; 
      margin: 0 auto; 
      background: white; 
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
    .header { 
      background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); 
      color: white; 
      padding: 30px; 
      text-align: center; 
    }
    .header h1 { 
      margin: 0; 
      font-size: 28px; 
      font-weight: 300; 
    }
    .header .tagline { 
      margin: 10px 0 0 0; 
      font-size: 16px; 
      opacity: 0.9; 
    }
    .content { 
      padding: 40px 30px; 
    }
    .content h2 { 
      color: #1e40af; 
      margin-bottom: 20px; 
      font-size: 22px; 
      font-weight: 600; 
    }
    .info-grid { 
      background: #f8fafc; 
      border-radius: 8px; 
      padding: 20px; 
      margin: 20px 0; 
      border-left: 4px solid #3b82f6; 
    }
    .info-row { 
      display: flex; 
      justify-content: space-between; 
      align-items: center; 
      padding: 8px 0; 
      border-bottom: 1px solid #e2e8f0; 
    }
    .info-row:last-child { 
      border-bottom: none; 
    }
    .info-label { 
      font-weight: 600; 
      color: #475569; 
      min-width: 120px; 
    }
    .info-value { 
      color: #1e293b; 
      text-align: right; 
      flex: 1; 
    }
    .message-box { 
      background: #f1f5f9; 
      border-radius: 8px; 
      padding: 20px; 
      margin: 20px 0; 
      border-left: 4px solid #10b981; 
    }
    .cta-button { 
      display: inline-block; 
      background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); 
      color: white; 
      text-decoration: none; 
      padding: 15px 30px; 
      border-radius: 8px; 
      font-weight: 600; 
      margin: 20px 0; 
      text-align: center; 
    }
    .footer { 
      background: #1e293b; 
      color: #94a3b8; 
      padding: 30px; 
      text-align: center; 
    }
    .footer a { 
      color: #60a5fa; 
      text-decoration: none; 
    }
    .divider { 
      height: 1px; 
      background: linear-gradient(to right, transparent, #e2e8f0, transparent); 
      margin: 30px 0; 
    }
    .badge { 
      background: #dbeafe; 
      color: #1e40af; 
      padding: 4px 12px; 
      border-radius: 20px; 
      font-size: 12px; 
      font-weight: 600; 
      display: inline-block; 
    }
  </style>
`;

export function createContactFormNotificationEmail(data: {
  name: string;
  email: string;
  company?: string;
  message: string;
}): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>New Contact Form Submission - onSAT</title>
      ${EMAIL_STYLES}
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🚨 New Contact Inquiry</h1>
          <div class="tagline">Fleet Management Solutions</div>
        </div>
        
        <div class="content">
          <h2>Contact Details</h2>
          <div class="info-grid">
            <div class="info-row">
              <div class="info-label">👤 Name:</div>
              <div class="info-value"><strong>${data.name}</strong></div>
            </div>
            <div class="info-row">
              <div class="info-label">📧 Email:</div>
              <div class="info-value"><a href="mailto:${data.email}">${data.email}</a></div>
            </div>
            <div class="info-row">
              <div class="info-label">🏢 Company:</div>
              <div class="info-value">${data.company || 'Not provided'}</div>
            </div>
          </div>
          
          <h2>Message</h2>
          <div class="message-box">
            ${data.message.replace(/\n/g, '<br>')}
          </div>
          
          <div class="divider"></div>
          
          <p style="text-align: center;">
            <a href="mailto:${data.email}?subject=Re: Your inquiry about onSAT fleet management" class="cta-button">
              Reply to ${data.name}
            </a>
          </p>
        </div>
        
        <div class="footer">
          <p><strong>onSAT Fleet Management</strong></p>
          <p>254 Chapman Rd, Ste 208 #22301, Newark, Delaware 19702</p>
          <p>📞 <a href="tel:+12062226808">+1 206 222 6808</a> | 📧 <a href="mailto:info@myonsat.com">info@myonsat.com</a></p>
        </div>
      </div>
    </body>
    </html>
  `;
}

export function createContactFormConfirmationEmail(data: {
  name: string;
  email: string;
  company?: string;
  message: string;
}): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Thank You for Contacting onSAT</title>
      ${EMAIL_STYLES}
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>✅ Message Received</h1>
          <div class="tagline">Thank you for your interest in onSAT</div>
        </div>
        
        <div class="content">
          <h2>Hello ${data.name}!</h2>
          <p>Thank you for reaching out to onSAT. We've received your inquiry and our team will review it promptly.</p>
          
          <div class="info-grid">
            <div class="info-row">
              <div class="info-label">📧 Your Email:</div>
              <div class="info-value">${data.email}</div>
            </div>
            <div class="info-row">
              <div class="info-label">🏢 Company:</div>
              <div class="info-value">${data.company || 'Not provided'}</div>
            </div>
            <div class="info-row">
              <div class="info-label">📅 Submitted:</div>
              <div class="info-value">${new Date().toLocaleString()}</div>
            </div>
          </div>
          
          <h2>Your Message</h2>
          <div class="message-box">
            ${data.message.replace(/\n/g, '<br>')}
          </div>
          
          <div class="divider"></div>
          
          <h2>What's Next?</h2>
          <p>Our fleet management experts will review your inquiry and respond within <strong>24 hours</strong>. In the meantime, feel free to explore our solutions:</p>
          
          <p style="text-align: center;">
            <a href="https://myonsat.com/" class="cta-button">
              Explore Our Solutions
            </a>
          </p>
          
          <div class="info-grid">
            <div class="info-row">
              <div class="info-label">🚛 Fleet Tracking</div>
              <div class="info-value">Real-time GPS monitoring</div>
            </div>
            <div class="info-row">
              <div class="info-label">📊 Analytics</div>
              <div class="info-value">Comprehensive reporting</div>
            </div>
            <div class="info-row">
              <div class="info-label">🛰️ Satellite Coverage</div>
              <div class="info-value">Global connectivity</div>
            </div>
          </div>
        </div>
        
        <div class="footer">
          <p><strong>onSAT Fleet Management</strong></p>
          <p>254 Chapman Rd, Ste 208 #22301, Newark, Delaware 19702</p>
          <p>📞 <a href="tel:+12062226808">+1 206 222 6808</a> | 📧 <a href="mailto:info@myonsat.com">info@myonsat.com</a></p>
          <p style="margin-top: 20px; font-size: 12px;">This is an automated confirmation email.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

export function createLeadFormNotificationEmail(data: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  role: string;
  fleetSize: string;
  message?: string;
}): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>New Lead Submission - onSAT</title>
      ${EMAIL_STYLES}
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎯 New Qualified Lead</h1>
          <div class="tagline">Fleet Management Solutions</div>
        </div>
        
        <div class="content">
          <div style="text-align: center; margin-bottom: 20px;">
            <span class="badge">High Priority Lead</span>
          </div>
          
          <h2>Lead Information</h2>
          <div class="info-grid">
            <div class="info-row">
              <div class="info-label">👤 Name:</div>
              <div class="info-value"><strong>${data.firstName} ${data.lastName}</strong></div>
            </div>
            <div class="info-row">
              <div class="info-label">📧 Email:</div>
              <div class="info-value"><a href="mailto:${data.email}">${data.email}</a></div>
            </div>
            <div class="info-row">
              <div class="info-label">📱 Phone:</div>
              <div class="info-value"><a href="tel:${data.phone}">${data.phone}</a></div>
            </div>
            <div class="info-row">
              <div class="info-label">🏢 Company:</div>
              <div class="info-value"><strong>${data.company}</strong></div>
            </div>
            <div class="info-row">
              <div class="info-label">💼 Role:</div>
              <div class="info-value">${data.role}</div>
            </div>
            <div class="info-row">
              <div class="info-label">🚛 Fleet Size:</div>
              <div class="info-value"><strong>${data.fleetSize}</strong></div>
            </div>
          </div>
          
          ${data.message ? `
            <h2>Additional Message</h2>
            <div class="message-box">
              ${data.message.replace(/\n/g, '<br>')}
            </div>
          ` : ''}
          
          <div class="divider"></div>
          
          <h2>Recommended Actions</h2>
          <div class="info-grid">
            <div class="info-row">
              <div class="info-label">🎯 Priority:</div>
              <div class="info-value"><strong>High - Contact within 1 hour</strong></div>
            </div>
            <div class="info-row">
              <div class="info-label">📞 Best Contact:</div>
              <div class="info-value">Phone call recommended</div>
            </div>
            <div class="info-row">
              <div class="info-label">📋 Next Step:</div>
              <div class="info-value">Schedule demo/consultation</div>
            </div>
          </div>
          
          <p style="text-align: center;">
            <a href="mailto:${data.email}?subject=onSAT Fleet Management - Let's discuss your needs" class="cta-button">
              Contact ${data.firstName} Now
            </a>
          </p>
        </div>
        
        <div class="footer">
          <p><strong>onSAT CRM System</strong></p>
          <p>Lead generated from website lead form</p>
          <p>📞 <a href="tel:+12062226808">+1 206 222 6808</a> | 📧 <a href="mailto:info@myonsat.com">info@myonsat.com</a></p>
        </div>
      </div>
    </body>
    </html>
  `;
}

export function createLeadFormConfirmationEmail(data: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  role: string;
  fleetSize: string;
  message?: string;
}): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Welcome to onSAT - Next Steps</title>
      ${EMAIL_STYLES}
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🚀 Welcome to onSAT</h1>
          <div class="tagline">Your Fleet Management Journey Starts Here</div>
        </div>
        
        <div class="content">
          <h2>Hello ${data.firstName}!</h2>
          <p>Thank you for your interest in onSAT's advanced fleet management solutions. We're excited to help <strong>${data.company}</strong> optimize its fleet operations.</p>
          
          <div class="info-grid">
            <div class="info-row">
              <div class="info-label">🏢 Company:</div>
              <div class="info-value">${data.company}</div>
            </div>
            <div class="info-row">
              <div class="info-label">💼 Your Role:</div>
              <div class="info-value">${data.role}</div>
            </div>
            <div class="info-row">
              <div class="info-label">🚛 Fleet Size:</div>
              <div class="info-value">${data.fleetSize}</div>
            </div>
            <div class="info-row">
              <div class="info-label">📅 Submitted:</div>
              <div class="info-value">${new Date().toLocaleString()}</div>
            </div>
          </div>
          
          ${data.message ? `
            <h2>Your Requirements</h2>
            <div class="message-box">
              ${data.message.replace(/\n/g, '<br>')}
            </div>
          ` : ''}
          
          <div class="divider"></div>
          
          <h2>What Happens Next?</h2>
          <div class="info-grid">
            <div class="info-row">
              <div class="info-label">⏰ Within 1 Hour:</div>
              <div class="info-value">Our expert will contact you</div>
            </div>
            <div class="info-row">
              <div class="info-label">📋 Assessment:</div>
              <div class="info-value">Analyze your fleet requirements</div>
            </div>
            <div class="info-row">
              <div class="info-label">🎯 Custom Demo:</div>
              <div class="info-value">Tailored solution presentation</div>
            </div>
            <div class="info-row">
              <div class="info-label">📊 Proposal:</div>
              <div class="info-value">Detailed implementation plan</div>
            </div>
          </div>
          
          <p style="text-align: center;">
            <a href="https://myonsat.com/" class="cta-button">
              Explore Our Solutions
            </a>
          </p>
          
          <h2>Why Choose onSAT?</h2>
          <div class="info-grid">
            <div class="info-row">
              <div class="info-label">🛰️ Global Coverage:</div>
              <div class="info-value">Satellite + cellular connectivity</div>
            </div>
            <div class="info-row">
              <div class="info-label">📱 Real-time Tracking:</div>
              <div class="info-value">Live GPS monitoring</div>
            </div>
            <div class="info-row">
              <div class="info-label">📊 Advanced Analytics:</div>
              <div class="info-value">Fuel, driver, route optimization</div>
            </div>
            <div class="info-row">
              <div class="info-label">🔒 Enterprise Security:</div>
              <div class="info-value">Bank-grade data protection</div>
            </div>
          </div>
          
          <div class="divider"></div>
          
          <p style="text-align: center; font-weight: 600; color: #1e40af;">
            Questions? Call us directly at <a href="tel:+12062226808">+1 206 222 6808</a>
          </p>
        </div>
        
        <div class="footer">
          <p><strong>onSAT Fleet Management</strong></p>
          <p>254 Chapman Rd, Ste 208 #22301, Newark, Delaware 19702</p>
          <p>📞 <a href="tel:+12062226808">+1 206 222 6808</a> | 📧 <a href="mailto:info@myonsat.com">info@myonsat.com</a></p>
          <p style="margin-top: 20px; font-size: 12px;">This is an automated welcome email.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}
export function createDeveloperFormNotificationEmail(data: {
  name: string;
  email: string;
  company?: string;
  message: string;
}): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>New Developer API Inquiry - onSAT</title>
      ${EMAIL_STYLES}
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🚀 New Developer Inquiry</h1>
          <div class="tagline">API Integration & Development</div>
        </div>
        
        <div class="content">
          <div style="text-align: center; margin-bottom: 20px;">
            <span class="badge">Developer API Request</span>
          </div>
          
          <h2>Developer Details</h2>
          <div class="info-grid">
            <div class="info-row">
              <div class="info-label">👤 Name:</div>
              <div class="info-value"><strong>${data.name}</strong></div>
            </div>
            <div class="info-row">
              <div class="info-label">📧 Email:</div>
              <div class="info-value"><a href="mailto:${data.email}">${data.email}</a></div>
            </div>
            <div class="info-row">
              <div class="info-label">🏢 Company:</div>
              <div class="info-value">${data.company || 'Not provided'}</div>
            </div>
          </div>
          
          <h2>API Integration Request</h2>
          <div class="message-box">
            ${data.message.replace(/\n/g, '<br>')}
          </div>
          
          <div class="divider"></div>
          
          <h2>Next Steps</h2>
          <div class="info-grid">
            <div class="info-row">
              <div class="info-label">📋 Priority:</div>
              <div class="info-value"><strong>High - Developer API</strong></div>
            </div>
            <div class="info-row">
              <div class="info-label">⏱️ Response Time:</div>
              <div class="info-value">Within 4 hours</div>
            </div>
            <div class="info-row">
              <div class="info-label">📚 Resources:</div>
              <div class="info-value">Send API documentation</div>
            </div>
          </div>
          
          <p style="text-align: center;">
            <a href="mailto:${data.email}?subject=Re: Your API integration inquiry - onSAT Developer Access" class="cta-button">
              Reply to Developer
            </a>
          </p>
        </div>
        
        <div class="footer">
          <p><strong>onSAT Developer Relations</strong></p>
          <p>254 Chapman Rd, Ste 208 #22301, Newark, Delaware 19702</p>
          <p>📞 <a href="tel:+12062226808">+1 206 222 6808</a> | 📧 <a href="mailto:dev@myonsat.com">dev@myonsat.com</a></p>
        </div>
      </div>
    </body>
    </html>
  `;
}

export function createDeveloperFormConfirmationEmail(data: {
  name: string;
  email: string;
  company?: string;
  message: string;
}): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Welcome to onSAT Developer Program</title>
      ${EMAIL_STYLES}
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎉 Welcome Developer!</h1>
          <div class="tagline">API Integration & Development Resources</div>
        </div>
        
        <div class="content">
          <h2>Hello ${data.name}!</h2>
          <p>Welcome to the onSAT Developer Program! We're excited to help you integrate our fleet management APIs into your applications.</p>
          
          <div class="info-grid">
            <div class="info-row">
              <div class="info-label">📧 Your Email:</div>
              <div class="info-value">${data.email}</div>
            </div>
            <div class="info-row">
              <div class="info-label">🏢 Company:</div>
              <div class="info-value">${data.company || 'Not provided'}</div>
            </div>
            <div class="info-row">
              <div class="info-label">📅 Submitted:</div>
              <div class="info-value">${new Date().toLocaleString()}</div>
            </div>
          </div>
          
          <h2>Your API Request</h2>
          <div class="message-box">
            ${data.message.replace(/\n/g, '<br>')}
          </div>
          
          <div class="divider"></div>
          
          <h2>What's Next?</h2>
          <p>Our developer relations team will contact you within <strong>4 hours</strong> with:</p>
          
          <div class="info-grid">
            <div class="info-row">
              <div class="info-label">📚 API Documentation</div>
              <div class="info-value">Complete integration guides</div>
            </div>
            <div class="info-row">
              <div class="info-label">🔑 Access Keys</div>
              <div class="info-value">Sandbox & production credentials</div>
            </div>
            <div class="info-row">
              <div class="info-label">💬 Support Channel</div>
              <div class="info-value">Direct developer support</div>
            </div>
            <div class="info-row">
              <div class="info-label">🛠️ SDK Resources</div>
              <div class="info-value">Code samples & SDKs</div>
            </div>
          </div>
          
          <p style="text-align: center;">
            <a href="https://myonsat.com/" class="cta-button">
              Explore Developer Resources
            </a>
          </p>
          
          <div class="divider"></div>
          
          <h2>API Capabilities</h2>
          <div class="info-grid">
            <div class="info-row">
              <div class="info-label">🚛 Fleet Tracking</div>
              <div class="info-value">Real-time GPS & telematics</div>
            </div>
            <div class="info-row">
              <div class="info-label">📊 Analytics APIs</div>
              <div class="info-value">Reports & data insights</div>
            </div>
            <div class="info-row">
              <div class="info-label">🛰️ Satellite Data</div>
              <div class="info-value">Global coverage APIs</div>
            </div>
            <div class="info-row">
              <div class="info-label">🔔 Webhooks</div>
              <div class="info-value">Real-time notifications</div>
            </div>
          </div>
        </div>
        
        <div class="footer">
          <p><strong>onSAT Developer Relations</strong></p>
          <p>254 Chapman Rd, Ste 208 #22301, Newark, Delaware 19702</p>
          <p>📞 <a href="tel:+12062226808">+1 206 222 6808</a> | 📧 <a href="mailto:dev@myonsat.com">dev@myonsat.com</a></p>
          <p style="margin-top: 20px; font-size: 12px;">This is an automated confirmation email.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

export function createDemoRequestNotificationEmail(data: {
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
}): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>New Demo Request - ${data.company}</title>
  <style>
    ${EMAIL_STYLES}
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🎯 New Demo Request - High Priority</h1>
    </div>
    
    <div class="content">
      <div class="greeting">
        <h2>New Demo Request from ${data.company}</h2>
        <p><strong>${data.firstName} ${data.lastName}</strong> has requested a personalized demo of onSAT's fleet management solution.</p>
      </div>
      
      <div class="details-box">
        <h3>👤 Contact Information</h3>
        <table>
          <tr><td><strong>Name:</strong></td><td>${data.firstName} ${data.lastName}</td></tr>
          <tr><td><strong>Email:</strong></td><td><a href="mailto:${data.email}">${data.email}</a></td></tr>
          <tr><td><strong>Phone:</strong></td><td>${data.phone}</td></tr>
          <tr><td><strong>Company:</strong></td><td>${data.company}</td></tr>
          <tr><td><strong>Job Title:</strong></td><td>${data.jobTitle}</td></tr>
          <tr><td><strong>Country:</strong></td><td>${data.country}</td></tr>
        </table>
      </div>
      
      <div class="info-box">
        <h3>🚛 Fleet Information</h3>
        <table>
          <tr><td><strong>Fleet Size:</strong></td><td>${data.fleetSize}</td></tr>
          <tr><td><strong>Industry:</strong></td><td>${data.industry}</td></tr>
          <tr><td><strong>Vehicle Types:</strong></td><td>${data.vehicleTypes.join(', ')}</td></tr>
          <tr><td><strong>Operating Regions:</strong></td><td>${data.operatingRegions.join(', ')}</td></tr>
          ${data.currentSolution ? `<tr><td><strong>Current Solution:</strong></td><td>${data.currentSolution}</td></tr>` : ''}
        </table>
      </div>
      
      <div class="urgent-box">
        <h3>🚨 Primary Challenges</h3>
        <ul>
          ${data.primaryChallenges.map(challenge => `<li>${challenge}</li>`).join('')}
        </ul>
      </div>
      
      <div class="details-box">
        <h3>📅 Demo Preferences</h3>
        <table>
          <tr><td><strong>Demo Type:</strong></td><td>${data.demoType}</td></tr>
          <tr><td><strong>Preferred Timeframe:</strong></td><td>${data.preferredDate}</td></tr>
          <tr><td><strong>Implementation Timeline:</strong></td><td>${data.timeframe}</td></tr>
          <tr><td><strong>Budget Range:</strong></td><td>${data.budget}</td></tr>
        </table>
      </div>
      
      ${data.specificRequirements ? `
      <div class="info-box">
        <h3>📋 Specific Requirements</h3>
        <p>${data.specificRequirements}</p>
      </div>
      ` : ''}
      
      ${data.specificFeatures ? `
      <div class="info-box">
        <h3>🎯 Features to Focus On</h3>
        <p>${data.specificFeatures}</p>
      </div>
      ` : ''}
      
      ${data.additionalInfo ? `
      <div class="info-box">
        <h3>💬 Additional Information</h3>
        <p>${data.additionalInfo}</p>
      </div>
      ` : ''}
      
      <div class="cta-section">
        <h3>🎯 Next Steps</h3>
        <ul>
          <li><strong>Contact within 24 hours</strong> to schedule the demo</li>
          <li><strong>Prepare customized demo</strong> focusing on their specific challenges and industry</li>
          <li><strong>Review their requirements</strong> and prepare relevant case studies</li>
          <li><strong>Marketing consent:</strong> ${data.marketingConsent ? 'Yes - can be added to marketing lists' : 'No - demo contact only'}</li>
        </ul>
      </div>
    </div>
    
    <div class="footer">
      <p>This demo request was submitted via the onSAT website and requires immediate attention.</p>
      <p><strong>Response SLA:</strong> Contact within 24 hours | <strong>Priority:</strong> High Value Lead</p>
    </div>
  </div>
</body>
</html>
  `;
}

export function createDemoRequestConfirmationEmail(data: {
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
}): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Your onSAT Demo Request Confirmed</title>
  <style>
    ${EMAIL_STYLES}
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Your Demo Request is Confirmed!</h1>
    </div>
    
    <div class="content">
      <div class="greeting">
        <h2>Hi ${data.firstName},</h2>
        <p>Thank you for requesting a personalized demo of onSAT's fleet management solution! We're excited to show you how our technology can help ${data.company} optimize your ${data.fleetSize} fleet.</p>
      </div>
      
      <div class="info-box">
        <h3>🚀 What happens next?</h3>
        <ul>
          <li><strong>Within 24 hours:</strong> A member of our sales team will contact you to schedule your personalized demo</li>
          <li><strong>Demo preparation:</strong> We'll customize the demo to focus on your specific industry (${data.industry}) and challenges</li>
          <li><strong>Live demonstration:</strong> See onSAT in action with real-world scenarios relevant to your fleet</li>
          <li><strong>Q&A session:</strong> Get all your questions answered by our technical experts</li>
          <li><strong>Next steps:</strong> Discuss implementation timeline and pricing options</li>
        </ul>
      </div>
      
      <div class="details-box">
        <h3>📋 Your demo request summary:</h3>
        <table>
          <tr><td><strong>Company:</strong></td><td>${data.company}</td></tr>
          <tr><td><strong>Industry:</strong></td><td>${data.industry}</td></tr>
          <tr><td><strong>Fleet Size:</strong></td><td>${data.fleetSize}</td></tr>
          <tr><td><strong>Preferred Demo Type:</strong></td><td>${data.demoType}</td></tr>
          <tr><td><strong>Preferred Timeframe:</strong></td><td>${data.preferredDate}</td></tr>
          <tr><td><strong>Implementation Timeline:</strong></td><td>${data.timeframe}</td></tr>
        </table>
      </div>
      
      <div class="urgent-box">
        <h3>🎯 We'll focus on solving these challenges:</h3>
        <ul>
          ${data.primaryChallenges.map(challenge => `<li>${challenge}</li>`).join('')}
        </ul>
      </div>
      
      <div class="cta-section">
        <h3>🔗 Resources to explore before your demo</h3>
        <p>While you wait for our team to contact you, here are some resources that might interest you:</p>
        <ul>
          <li><strong>Customer Success Stories:</strong> Read how similar companies in ${data.industry} have benefited from onSAT</li>
          <li><strong>Product Overview:</strong> Learn about our comprehensive fleet management features</li>
          <li><strong>Global Coverage:</strong> See how our satellite technology works in ${data.operatingRegions.join(' and ')}</li>
          <li><strong>ROI Calculator:</strong> Estimate potential savings for your ${data.fleetSize} fleet</li>
        </ul>
      </div>
      
      ${data.specificFeatures ? `
      <div class="info-box">
        <h3>✨ Special focus areas for your demo:</h3>
        <p>${data.specificFeatures}</p>
      </div>
      ` : ''}
    </div>
    
    <div class="footer">
      <p>Best regards,<br>
      The onSAT Sales Team</p>
      
      <div class="contact-info">
        <p><strong>Questions before your demo?</strong> Reply to this email or contact us at <a href="mailto:sales@myonsat.com">sales@myonsat.com</a></p>
        <p>📞 +1 206 222 6808 | 🌐 <a href="https://myonsat.com">myonsat.com</a></p>
      </div>
      
      <p class="disclaimer">This email was sent to ${data.email} because you requested a demo from onSAT. We're excited to show you how our solution can transform your fleet operations!</p>
    </div>
  </div>
</body>
</html>
  `;
}
