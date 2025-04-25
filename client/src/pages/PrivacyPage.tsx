import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function PrivacyPage() {
  // Change background color for this page
  useEffect(() => {
    document.body.classList.add('legal-page');
    return () => {
      document.body.classList.remove('legal-page');
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-primary text-white py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-lg opacity-90">
            Last updated: March 23, 2025
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto max-w-4xl py-16 px-4">
        <div className="bg-white rounded-xl shadow-sm p-8 mb-10">
          <div className="prose prose-blue max-w-none">
            <h2>Privacy Policy for onSAT</h2>
            <p>
              At onSAT, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our fleet management and telematics services, website, and mobile applications (collectively, the "Services"). Please read this Privacy Policy carefully. By accessing or using our Services, you acknowledge that you have read and understood this Privacy Policy.
            </p>

            <h3>1. Information We Collect</h3>
            <p>
              We collect several types of information from and about users of our Services:
            </p>
            <h4>1.1 Personal Information</h4>
            <p>
              Personal information is data that can be used to identify you individually, such as:
            </p>
            <ul>
              <li>Contact information (name, email address, mailing address, phone number)</li>
              <li>Account credentials (username, password)</li>
              <li>Billing information (credit card details, billing address)</li>
              <li>Company information (business name, industry, fleet size)</li>
              <li>Profile information (job title, profile picture)</li>
            </ul>

            <h4>1.2 Vehicle and Telematics Data</h4>
            <p>
              Through our Services, we collect data about vehicles in your fleet, such as:
            </p>
            <ul>
              <li>Vehicle identification information (VIN, license plate number)</li>
              <li>GPS location data</li>
              <li>Speed, acceleration, and braking patterns</li>
              <li>Fuel consumption and efficiency</li>
              <li>Engine diagnostics and vehicle health metrics</li>
              <li>Driver behavior data</li>
              <li>Route history</li>
            </ul>

            <h4>1.3 Usage Information</h4>
            <p>
              We collect information about how you use our Services:
            </p>
            <ul>
              <li>Log data (IP address, browser type, pages visited, time spent on pages)</li>
              <li>Device information (hardware model, operating system, unique device identifiers)</li>
              <li>Feature usage patterns</li>
              <li>User preferences and settings</li>
            </ul>

            <h3>2. How We Collect Information</h3>
            <p>
              We collect information through:
            </p>
            <ul>
              <li>Direct interactions (account registration, customer support, surveys)</li>
              <li>Automated technologies (telematics devices, GPS trackers, on-board diagnostics)</li>
              <li>Cookies and similar tracking technologies</li>
              <li>Third-party sources (business partners, public databases)</li>
            </ul>

            <h3>3. How We Use Your Information</h3>
            <p>
              We use the information we collect to:
            </p>
            <ul>
              <li>Provide, maintain, and improve our Services</li>
              <li>Process transactions and manage your account</li>
              <li>Monitor and analyze fleet performance and driver behavior</li>
              <li>Generate insights and reports on fleet operations</li>
              <li>Send notifications, alerts, and updates</li>
              <li>Respond to customer service requests</li>
              <li>Develop new features and services</li>
              <li>Ensure the security and integrity of our Services</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h3>4. Disclosure of Your Information</h3>
            <p>
              We may share your information with:
            </p>
            <ul>
              <li>Affiliated companies and subsidiaries</li>
              <li>Service providers and business partners who assist us in delivering our Services</li>
              <li>Legal authorities when required by law or to protect our rights</li>
              <li>Business acquirers in the event of a merger, acquisition, or asset sale</li>
            </ul>
            <p>
              We do not sell your personal information to third parties for marketing purposes.
            </p>

            <h3>5. Data Security</h3>
            <p>
              We implement appropriate technical and organizational measures to protect your information from unauthorized access, disclosure, alteration, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
            </p>

            <h3>6. Data Retention</h3>
            <p>
              We retain your information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law. When determining the appropriate retention period, we consider the amount, nature, and sensitivity of the data, the potential risk of harm from unauthorized use or disclosure, and applicable legal requirements.
            </p>

            <h3>7. Your Privacy Rights</h3>
            <p>
              Depending on your location, you may have certain rights regarding your personal information:
            </p>
            <ul>
              <li>Access: The right to request copies of your personal information</li>
              <li>Rectification: The right to request correction of inaccurate information</li>
              <li>Erasure: The right to request deletion of your information</li>
              <li>Restriction: The right to request restriction of processing of your information</li>
              <li>Data portability: The right to receive your information in a structured format</li>
              <li>Objection: The right to object to processing of your information</li>
            </ul>
            <p>
              To exercise these rights, please contact us using the information provided below.
            </p>

            <h3>8. International Data Transfers</h3>
            <p>
              Your information may be transferred to, and processed in, countries other than the country in which you reside. These countries may have data protection laws that differ from the laws of your country. We implement appropriate safeguards to ensure your information receives an adequate level of protection when transferred internationally.
            </p>

            <h3>9. Children's Privacy</h3>
            <p>
              Our Services are not intended for children under 16 years of age. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately.
            </p>

            <h3>10. Changes to Our Privacy Policy</h3>
            <p>
              We may update this Privacy Policy from time to time. The most current version will be posted on our website with the effective date. We encourage you to review this Privacy Policy periodically.
            </p>

            <h3>11. Contact Information</h3>
            <p>
              If you have questions or concerns about this Privacy Policy or our privacy practices, please contact us at:
            </p>
            <p>
              onSAT, Inc.<br />
              254 Chapman Rd, Ste 208 #22301<br />
              Newark, Delaware 19702<br />
              United States of America<br />
              Email: info@myonsat.com<br />
              Phone: +1 (555) 123-4567
            </p>
          </div>
        </div>

        <div className="flex justify-center">
          <Button 
            onClick={() => window.history.back()} 
            variant="outline" 
            className="mr-4"
          >
            Back
          </Button>
          <Button>Accept Privacy Policy</Button>
        </div>
      </div>
    </div>
  );
}