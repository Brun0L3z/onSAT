const fs = require('fs');
const path = require('path');
const htmlPdf = require('html-pdf-node');

// Create the brochures directory if it doesn't exist
const brochuresDir = path.join(__dirname, '../client/public/brochures');
if (!fs.existsSync(brochuresDir)) {
  fs.mkdirSync(brochuresDir, { recursive: true });
}

// Company profile brochure
const companyProfileHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>onSAT - Company Profile</title>
  <style>
    body {
      font-family: 'Helvetica', 'Arial', sans-serif;
      margin: 0;
      padding: 0;
      color: #333;
    }
    .page {
      width: 210mm;
      height: 297mm;
      padding: 20mm;
      position: relative;
      page-break-after: always;
    }
    .cover {
      background: linear-gradient(135deg, #004494 0%, #0066cc 100%);
      color: white;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      height: 257mm;
    }
    .logo {
      margin-bottom: 40px;
      width: 150px;
      height: 150px;
      background-color: white;
      border-radius: 75px;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    h1 {
      font-size: 42px;
      font-weight: 700;
      margin: 0 0 10px 0;
      text-align: center;
    }
    h2 {
      font-size: 28px;
      font-weight: 600;
      margin: 0 0 30px 0;
      text-align: center;
    }
    h3 {
      font-size: 24px;
      font-weight: 600;
      margin: 40px 0 20px 0;
      color: #004494;
    }
    p {
      font-size: 14px;
      line-height: 1.6;
      margin-bottom: 20px;
    }
    .section {
      margin-bottom: 30px;
    }
    .footer {
      position: absolute;
      bottom: 20mm;
      left: 20mm;
      right: 20mm;
      text-align: center;
      font-size: 12px;
      color: #666;
    }
    .blue-text {
      color: #004494;
    }
    .contact-info {
      margin-top: 40px;
      text-align: center;
    }
    .contact-info p {
      margin: 5px 0;
    }
    .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin: 30px 0;
    }
    .box {
      border: 1px solid #ddd;
      border-radius: 10px;
      padding: 20px;
    }
    .box h4 {
      color: #004494;
      margin-top: 0;
    }
  </style>
</head>
<body>
  <!-- Cover Page -->
  <div class="page cover">
    <div class="logo">
      <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAIAAAD/gAIDAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAA3VpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDYuMC1jMDAyIDc5LjE2NDQ2MCwgMjAyMC8wNS8xMi0xNjowNDoxNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0UmVmPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VSZWYjIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtcE1NOk9yaWdpbmFsRG9jdW1lbnRJRD0ieG1wLmRpZDo0Y2JjYjM1NC1kZDVkLTBhNDktOTcyMC0yODU3ZmI4NmRmYmEiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6MkRFQ0VDMjAzOUFGMTFFQkFCNDJEOUEyNTI5Mzk2NTUiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6MkRFQ0VDMUYzOUFGMTFFQkFCNDJEOUEyNTI5Mzk2NTUiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDIxLjIgKE1hY2ludG9zaCkiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDo0Y2JjYjM1NC1kZDVkLTBhNDktOTcyMC0yODU3ZmI4NmRmYmEiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6NGNiY2IzNTQtZGQ1ZC0wYTQ5LTk3MjAtMjg1N2ZiODZkZmJhIi8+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" alt="onSAT Logo" style="width: 100px;">
    </div>
    <h1>onSAT</h1>
    <h2>Company Profile</h2>
    <p style="margin-top: 40px; font-size: 16px;">Securing and Optimizing Fleets Globally</p>
  </div>

  <!-- About Page -->
  <div class="page">
    <h2 class="blue-text">About onSAT</h2>
    <p>
      onSAT is at the forefront of fleet management technology, leveraging AI and satellite communications to revolutionize how vehicles and assets are tracked, secured, and managed across the globe. Founded in 2019, we've quickly established ourselves as an industry leader with operations in 45 countries and a customer base spanning from individual vehicle owners to multinational corporations and government agencies.
    </p>
    <p>
      Our mission is to provide unparalleled security and efficiency for vehicle fleets through innovative technology solutions that work everywhere—even in the most remote locations on earth. By combining cutting-edge AI algorithms with robust satellite connectivity, we offer continuous monitoring and real-time analytics that help our clients optimize operations, enhance security, and reduce costs.
    </p>
    
    <h3>Our Expertise</h3>
    <div class="grid">
      <div class="box">
        <h4>Satellite Connectivity</h4>
        <p>Reliable global coverage ensures your fleet is always connected, even in remote areas without cellular service.</p>
      </div>
      <div class="box">
        <h4>AI-Powered Analytics</h4>
        <p>Advanced algorithms that transform raw data into actionable insights for optimizing routes, predicting maintenance, and improving security.</p>
      </div>
      <div class="box">
        <h4>Cybersecurity</h4>
        <p>Military-grade encryption and security protocols protect your fleet data from unauthorized access and cyber threats.</p>
      </div>
      <div class="box">
        <h4>Hardware Innovation</h4>
        <p>Durable, low-power tracking devices designed to withstand extreme environments and provide years of reliable service.</p>
      </div>
    </div>
    
    <div class="footer">
      onSAT Global Headquarters | 123 Tech Boulevard, San Francisco, CA 94105 | www.onsat.tech
    </div>
  </div>

  <!-- Solutions Page -->
  <div class="page">
    <h2 class="blue-text">Our Solutions</h2>
    <p>
      At onSAT, we design comprehensive solutions tailored to the unique needs of different sectors. Our technology platform is modular and scalable, allowing clients to select the features that best address their specific challenges.
    </p>
    
    <h3>Core Services</h3>
    <div class="section">
      <h4 class="blue-text">FleetSecure™</h4>
      <p>Our flagship security system provides continuous monitoring, tamper alerts, and remote immobilization capabilities to protect your vehicles from theft and unauthorized use. With geofencing technology, you'll receive instant notifications when vehicles deviate from designated areas.</p>
      
      <h4 class="blue-text">RouteMaster™</h4>
      <p>Optimize routing and logistics with our AI-powered system that analyzes traffic patterns, weather conditions, and historical data to suggest the most efficient routes, reducing fuel consumption and delivery times by up to 27%.</p>
      
      <h4 class="blue-text">DriverSafe™</h4>
      <p>Enhance driver safety through continuous monitoring of driving patterns, with real-time feedback and coaching. This service has been proven to reduce accident rates by up to 40% while lowering insurance premiums for fleet operators.</p>
      
      <h4 class="blue-text">MaintenanceIQ™</h4>
      <p>Predictive maintenance analytics that monitor vehicle health in real-time, identifying potential issues before they cause breakdowns. This proactive approach extends vehicle lifespan and reduces maintenance costs by up to 30%.</p>
    </div>
    
    <div class="footer">
      onSAT Global Headquarters | 123 Tech Boulevard, San Francisco, CA 94105 | www.onsat.tech
    </div>
  </div>

  <!-- Industries Page -->
  <div class="page">
    <h2 class="blue-text">Industries We Serve</h2>
    <p>
      onSAT solutions are deployed across a wide range of industries, bringing specialized capabilities to address sector-specific challenges:
    </p>
    
    <div class="section">
      <h4 class="blue-text">Logistics & Transportation</h4>
      <p>Optimize delivery routes, monitor cargo conditions, and ensure timely arrivals. Our solutions have helped logistics companies reduce fuel costs by up to 15% while improving on-time delivery rates by 22%.</p>
      
      <h4 class="blue-text">Mining & Resources</h4>
      <p>Ensure safety compliance and efficient operations in remote mining sites. Our technology monitors vehicle health in harsh conditions and provides emergency response capabilities when accidents occur.</p>
      
      <h4 class="blue-text">Public Transportation</h4>
      <p>Enhance passenger experience through accurate arrival predictions and optimize fleet utilization. Cities using our solutions have reduced wait times by up to 35% and improved overall service reliability.</p>
      
      <h4 class="blue-text">Emergency Services</h4>
      <p>Reduce response times and coordinate complex emergency operations. Our solutions provide real-time visibility of all assets during critical situations, improving coordination and saving lives.</p>
      
      <h4 class="blue-text">Construction</h4>
      <p>Track equipment utilization, prevent theft, and optimize site logistics. Construction companies using onSAT have reduced equipment idle time by 40% and virtually eliminated theft incidents.</p>
      
      <h4 class="blue-text">Government & Defense</h4>
      <p>Secure sensitive operations with enhanced encryption and specialized monitoring capabilities designed to meet the highest security standards required by government agencies worldwide.</p>
    </div>
    
    <div class="footer">
      onSAT Global Headquarters | 123 Tech Boulevard, San Francisco, CA 94105 | www.onsat.tech
    </div>
  </div>

  <!-- Contact Page -->
  <div class="page">
    <h2 class="blue-text">Global Presence</h2>
    <p>
      With operations in 45 countries and regional offices on six continents, onSAT delivers local support backed by global expertise. Our team of over 500 professionals includes experts in satellite communications, AI development, cybersecurity, and fleet management.
    </p>
    
    <h3>Key Regional Offices</h3>
    <div class="section">
      <p><strong class="blue-text">North America:</strong> San Francisco (HQ), Chicago, Toronto</p>
      <p><strong class="blue-text">Europe:</strong> London, Berlin, Madrid</p>
      <p><strong class="blue-text">Asia Pacific:</strong> Singapore, Tokyo, Sydney</p>
      <p><strong class="blue-text">Middle East & Africa:</strong> Dubai, Johannesburg</p>
      <p><strong class="blue-text">Latin America:</strong> Mexico City, São Paulo</p>
    </div>
    
    <div class="contact-info">
      <h3>Contact Us</h3>
      <p>Email: info@onsat.tech</p>
      <p>Phone: +1 (555) 123-4567</p>
      <p>Web: www.onsat.tech</p>
      
      <p style="margin-top: 30px;">
        To learn more about how onSAT can transform your fleet operations,
        <br>contact our team for a personalized consultation.
      </p>
    </div>
    
    <div class="footer">
      © 2025 onSAT Technologies. All rights reserved.
    </div>
  </div>
</body>
</html>
`;

// Comprehensive solutions brochure
const solutionsBrochureHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>onSAT - Comprehensive Solutions</title>
  <style>
    body {
      font-family: 'Helvetica', 'Arial', sans-serif;
      margin: 0;
      padding: 0;
      color: #333;
    }
    .page {
      width: 210mm;
      height: 297mm;
      padding: 20mm;
      position: relative;
      page-break-after: always;
    }
    .cover {
      background: linear-gradient(135deg, #004494 0%, #0066cc 100%);
      color: white;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      height: 257mm;
    }
    .logo {
      margin-bottom: 40px;
      width: 150px;
      height: 150px;
      background-color: white;
      border-radius: 75px;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    h1 {
      font-size: 42px;
      font-weight: 700;
      margin: 0 0 10px 0;
      text-align: center;
    }
    h2 {
      font-size: 28px;
      font-weight: 600;
      margin: 0 0 30px 0;
      text-align: center;
    }
    h3 {
      font-size: 24px;
      font-weight: 600;
      margin: 40px 0 20px 0;
      color: #004494;
    }
    h4 {
      font-size: 18px;
      font-weight: 600;
      margin: 20px 0 10px 0;
      color: #004494;
    }
    p {
      font-size: 14px;
      line-height: 1.6;
      margin-bottom: 20px;
    }
    .section {
      margin-bottom: 30px;
    }
    .footer {
      position: absolute;
      bottom: 20mm;
      left: 20mm;
      right: 20mm;
      text-align: center;
      font-size: 12px;
      color: #666;
    }
    .blue-text {
      color: #004494;
    }
    .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin: 30px 0;
    }
    .box {
      border: 1px solid #ddd;
      border-radius: 10px;
      padding: 15px;
      background-color: #f8f9fa;
    }
    .feature-list {
      list-style: none;
      padding-left: 0;
    }
    .feature-list li {
      margin-bottom: 10px;
      padding-left: 25px;
      position: relative;
    }
    .feature-list li:before {
      content: "✓";
      color: #004494;
      position: absolute;
      left: 0;
      font-weight: bold;
    }
    .pricing-table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
    }
    .pricing-table th, .pricing-table td {
      border: 1px solid #ddd;
      padding: 10px;
      text-align: left;
    }
    .pricing-table th {
      background-color: #004494;
      color: white;
    }
    .pricing-table tr:nth-child(even) {
      background-color: #f2f2f2;
    }
    .case-study {
      background-color: #f8f9fa;
      border-left: 4px solid #004494;
      padding: 15px;
      margin: 20px 0;
    }
  </style>
</head>
<body>
  <!-- Cover Page -->
  <div class="page cover">
    <div class="logo">
      <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAIAAAD/gAIDAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAA3VpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDYuMC1jMDAyIDc5LjE2NDQ2MCwgMjAyMC8wNS8xMi0xNjowNDoxNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0UmVmPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VSZWYjIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtcE1NOk9yaWdpbmFsRG9jdW1lbnRJRD0ieG1wLmRpZDo0Y2JjYjM1NC1kZDVkLTBhNDktOTcyMC0yODU3ZmI4NmRmYmEiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6MkRFQ0VDMjAzOUFGMTFFQkFCNDJEOUEyNTI5Mzk2NTUiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6MkRFQ0VDMUYzOUFGMTFFQkFCNDJEOUEyNTI5Mzk2NTUiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDIxLjIgKE1hY2ludG9zaCkiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDo0Y2JjYjM1NC1kZDVkLTBhNDktOTcyMC0yODU3ZmI4NmRmYmEiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6NGNiY2IzNTQtZGQ1ZC0wYTQ5LTk3MjAtMjg1N2ZiODZkZmJhIi8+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" alt="onSAT Logo" style="width: 100px;">
    </div>
    <h1>onSAT</h1>
    <h2>Comprehensive Solutions</h2>
    <p style="margin-top: 40px; font-size: 16px;">Advanced Fleet Management & Telematics Technology</p>
  </div>

  <!-- Technology Overview -->
  <div class="page">
    <h2 class="blue-text">Our Technology Platform</h2>
    <p>
      The onSAT platform integrates cutting-edge hardware with sophisticated software solutions to provide comprehensive fleet management capabilities that work seamlessly anywhere on the planet.
    </p>
    
    <h3>Core Technology Components</h3>
    
    <div class="section">
      <h4>1. Advanced Hardware</h4>
      <p>Our proprietary tracking devices are engineered to withstand extreme conditions while maintaining reliable connectivity:</p>
      <ul class="feature-list">
        <li><strong>DuraTrak™ Device:</strong> Military-grade hardware with IP68 rating for dust and water resistance, operating in temperatures from -40°C to +85°C</li>
        <li><strong>Extended Battery Life:</strong> Low-power consumption design with smart sleep modes providing up to 5 years of operation without recharging</li>
        <li><strong>Multi-Network Connectivity:</strong> Seamless switching between satellite, cellular, and mesh networks ensures continuous communication</li>
        <li><strong>Tamper Protection:</strong> Advanced sensors detect unauthorized removal or tampering attempts and trigger immediate alerts</li>
        <li><strong>Integrated Sensors:</strong> Built-in accelerometers, temperature monitors, and optional integration with vehicle diagnostics systems</li>
      </ul>
      
      <h4>2. Satellite Communication</h4>
      <p>Our global network ensures connectivity even in the most remote locations:</p>
      <ul class="feature-list">
        <li><strong>Low-Earth Orbit Satellite Integration:</strong> Partnership with leading satellite networks provides coverage across oceans, deserts, and remote regions</li>
        <li><strong>Bandwidth Optimization:</strong> Intelligent data compression techniques minimize transmission costs while maximizing information delivery</li>
        <li><strong>Prioritized Messaging:</strong> Critical alerts receive transmission priority to ensure emergency information is never delayed</li>
      </ul>
      
      <h4>3. AI-Powered Analytics</h4>
      <p>Our artificial intelligence systems transform raw data into actionable insights:</p>
      <ul class="feature-list">
        <li><strong>Predictive Maintenance:</strong> Machine learning algorithms identify potential vehicle failures before they occur</li>
        <li><strong>Route Optimization:</strong> Real-time traffic analysis and historical pattern recognition to recommend optimal travel paths</li>
        <li><strong>Driver Behavior Analysis:</strong> Identification of risky driving patterns with personalized coaching recommendations</li>
        <li><strong>Fuel Efficiency Modeling:</strong> Advanced analytics to minimize fuel consumption across your fleet</li>
      </ul>
    </div>
    
    <div class="footer">
      onSAT Global Headquarters | 123 Tech Boulevard, San Francisco, CA 94105 | www.onsat.tech
    </div>
  </div>

  <!-- Solution Packages -->
  <div class="page">
    <h2 class="blue-text">Solution Packages</h2>
    <p>
      Our modular platform allows you to select the specific capabilities that address your organization's unique challenges:
    </p>
    
    <div class="section">
      <h4>Essential Package</h4>
      <div class="box">
        <p>Core tracking and fleet management functionality ideal for small to medium fleets:</p>
        <ul class="feature-list">
          <li>Real-time vehicle location tracking with historical journey replay</li>
          <li>Basic geofencing capabilities with entry/exit notifications</li>
          <li>Standard maintenance scheduling based on time or mileage</li>
          <li>Driver identification and basic reporting</li>
          <li>Mobile app access for managers and limited user access control</li>
        </ul>
      </div>
      
      <h4>Professional Package</h4>
      <div class="box">
        <p>Enhanced capabilities for medium to large fleets with more complex requirements:</p>
        <ul class="feature-list">
          <li>All Essential features plus:</li>
          <li>Advanced geofencing with custom polygon zones and time-based rules</li>
          <li>Driver behavior monitoring with detailed safety scoring</li>
          <li>Fuel usage monitoring and basic efficiency reporting</li>
          <li>Basic predictive maintenance alerts</li>
          <li>Route optimization recommendations</li>
          <li>Advanced reporting and dashboard customization</li>
        </ul>
      </div>
      
      <h4>Enterprise Package</h4>
      <div class="box">
        <p>Comprehensive solution for organizations with complex logistics operations:</p>
        <ul class="feature-list">
          <li>All Professional features plus:</li>
          <li>Global satellite coverage for tracking in remote areas</li>
          <li>Advanced AI-powered predictive maintenance</li>
          <li>Dynamic route optimization with real-time traffic integration</li>
          <li>Advanced driver coaching system with personalized improvement plans</li>
          <li>Enhanced security features including remote immobilization</li>
          <li>Custom API integration with existing enterprise systems</li>
          <li>Dedicated account management and 24/7 priority support</li>
        </ul>
      </div>
      
      <h4>Government & Defense Package</h4>
      <div class="box">
        <p>Specialized solutions meeting the highest security standards:</p>
        <ul class="feature-list">
          <li>All Enterprise features plus:</li>
          <li>Military-grade encryption for all communications</li>
          <li>Enhanced anti-jamming capabilities</li>
          <li>Secure, siloed data storage with enhanced privacy controls</li>
          <li>Specialized emergency response protocols</li>
          <li>Compatibility with secure government networks</li>
          <li>Advanced asset protection and anti-theft measures</li>
        </ul>
      </div>
    </div>
    
    <div class="footer">
      onSAT Global Headquarters | 123 Tech Boulevard, San Francisco, CA 94105 | www.onsat.tech
    </div>
  </div>

  <!-- Pricing Information -->
  <div class="page">
    <h2 class="blue-text">Implementation & Support</h2>
    
    <div class="section">
      <h3>Deployment Process</h3>
      <p>
        Our structured implementation approach ensures a smooth transition to the onSAT platform:
      </p>
      <ol>
        <li><strong>Needs Assessment:</strong> Comprehensive analysis of your fleet operations and specific challenges</li>
        <li><strong>Solution Design:</strong> Customized implementation plan tailored to your organization's requirements</li>
        <li><strong>Hardware Installation:</strong> Professional installation of tracking devices by certified technicians</li>
        <li><strong>System Configuration:</strong> Setup of software platform with customized reports and alerts</li>
        <li><strong>User Training:</strong> Comprehensive training sessions for managers, dispatchers, and drivers</li>
        <li><strong>Go-Live Support:</strong> Dedicated specialists during the critical initial deployment phase</li>
        <li><strong>Ongoing Optimization:</strong> Regular reviews and adjustments to maximize system benefits</li>
      </ol>
      
      <h3>Support Options</h3>
      <table class="pricing-table">
        <tr>
          <th>Support Level</th>
          <th>Response Time</th>
          <th>Available Hours</th>
          <th>Features</th>
        </tr>
        <tr>
          <td>Standard</td>
          <td>Next business day</td>
          <td>Business hours (regional)</td>
          <td>Email & phone support, knowledge base access</td>
        </tr>
        <tr>
          <td>Premium</td>
          <td>4 hours</td>
          <td>Extended hours (12/7)</td>
          <td>Priority queue, named support contacts, quarterly reviews</td>
        </tr>
        <tr>
          <td>Enterprise</td>
          <td>1 hour</td>
          <td>24/7/365</td>
          <td>Dedicated support team, emergency escalation, monthly optimization reviews</td>
        </tr>
      </table>
      
      <h3>Success Story: Global Logistics Company</h3>
      <div class="case-study">
        <p>
          A leading international logistics company with 1,200 vehicles across 17 countries implemented the onSAT Enterprise solution in 2023. Within six months, they achieved:
        </p>
        <ul class="feature-list">
          <li>12% reduction in fuel costs through improved routing and driver behavior monitoring</li>
          <li>38% decrease in maintenance expenses due to predictive maintenance alerts</li>
          <li>18% improvement in on-time deliveries</li>
          <li>91% reduction in vehicle theft incidents</li>
          <li>Return on investment achieved in just 9 months</li>
        </ul>
      </div>
    </div>
    
    <div class="footer">
      onSAT Global Headquarters | 123 Tech Boulevard, San Francisco, CA 94105 | www.onsat.tech
    </div>
  </div>

  <!-- Contact Information -->
  <div class="page">
    <h2 class="blue-text">Next Steps</h2>
    
    <div class="section">
      <p>
        Experience the onSAT difference for yourself with these engagement options:
      </p>
      
      <h3>Free Consultation</h3>
      <p>
        Our fleet efficiency experts will analyze your current operations and identify specific areas where the onSAT platform can deliver measurable improvements. This no-obligation consultation includes:
      </p>
      <ul class="feature-list">
        <li>Comprehensive assessment of your current fleet management challenges</li>
        <li>ROI projection based on your specific fleet size and operations</li>
        <li>Customized solution recommendation</li>
        <li>Competitive analysis comparing onSAT to alternative solutions</li>
      </ul>
      
      <h3>Pilot Program</h3>
      <p>
        Experience the full capabilities of onSAT with a limited deployment across a small portion of your fleet. Our pilot programs include:
      </p>
      <ul class="feature-list">
        <li>90-day implementation with professional installation</li>
        <li>Full access to all platform features applicable to your business</li>
        <li>Detailed reporting on achieved benefits and ROI</li>
        <li>Option to expand to full fleet implementation with credit for pilot costs</li>
      </ul>
      
      <h3>Schedule a Demo</h3>
      <p>
        See the onSAT platform in action with a personalized demonstration focused on your specific industry challenges. Our product specialists will showcase:
      </p>
      <ul class="feature-list">
        <li>Real-world application of onSAT technology in your industry</li>
        <li>Dashboard customization possibilities</li>
        <li>Integration capabilities with your existing systems</li>
        <li>Mobile applications for managers and drivers</li>
      </ul>
      
      <div style="margin-top: 60px; text-align: center;">
        <h3>Contact Us Today</h3>
        <p>Ready to transform your fleet operations? Our team is standing by to assist you.</p>
        <p><strong>Email:</strong> solutions@onsat.tech</p>
        <p><strong>Phone:</strong> +1 (555) 123-4567</p>
        <p><strong>Web:</strong> www.onsat.tech/solutions</p>
      </div>
    </div>
    
    <div class="footer">
      © 2025 onSAT Technologies. All rights reserved.
    </div>
  </div>
</body>
</html>
`;

// Generate PDFs
const companyProfileOptions = { format: 'A4', printBackground: true };
const solutionsOptions = { format: 'A4', printBackground: true };

// Create the PDFs
const generatePDFs = async () => {
  try {
    // Generate company profile PDF
    await htmlPdf.generatePdf({ content: companyProfileHtml }, companyProfileOptions)
      .then(pdfBuffer => {
        fs.writeFileSync(path.join(brochuresDir, 'onSAT-Company-Profile.pdf'), pdfBuffer);
        console.log('Company profile PDF generated successfully');
      });

    // Generate solutions brochure PDF
    await htmlPdf.generatePdf({ content: solutionsBrochureHtml }, solutionsOptions)
      .then(pdfBuffer => {
        fs.writeFileSync(path.join(brochuresDir, 'onSAT-Solutions-Brochure.pdf'), pdfBuffer);
        console.log('Solutions brochure PDF generated successfully');
      });

    console.log('All PDF brochures generated successfully!');
  } catch (error) {
    console.error('Error generating PDFs:', error);
  }
};

// Run the PDF generation
generatePDFs();