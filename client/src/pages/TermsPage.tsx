import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function TermsPage() {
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
          <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
          <p className="text-lg opacity-90">
            Last updated: March 23, 2025
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto max-w-4xl py-16 px-4">
        <div className="bg-white rounded-xl shadow-sm p-8 mb-10">
          <div className="prose prose-blue max-w-none">
            <h2>Welcome to onSAT</h2>
            <p>
              These Terms of Service ("Terms") govern your use of the onSAT website, software applications, products, and services (collectively, the "Services"). By accessing or using our Services, you agree to be bound by these Terms. If you do not agree to these Terms, please do not use our Services.
            </p>

            <h3>1. Acceptance of Terms</h3>
            <p>
              By accessing or using the Services, you acknowledge that you have read, understood, and agree to be bound by these Terms. We reserve the right to modify these Terms at any time. Your continued use of the Services following the posting of revised Terms means that you accept and agree to the changes.
            </p>

            <h3>2. Description of Services</h3>
            <p>
              onSAT provides fleet management and telematics solutions that include satellite tracking, AI-powered analytics, security features, and related services for monitoring and managing vehicle fleets. The specific features and functionality available to you will depend on the subscription plan or services you have selected.
            </p>

            <h3>3. Account Registration</h3>
            <p>
              To access certain features of the Services, you must register for an account. You agree to provide accurate, current, and complete information during the registration process and to update such information to keep it accurate, current, and complete. You are responsible for safeguarding your password and for all activities that occur under your account.
            </p>

            <h3>4. License and Restrictions</h3>
            <p>
              Subject to these Terms, we grant you a limited, non-exclusive, non-transferable, and revocable license to access and use the Services for your personal or internal business purposes. You may not:
            </p>
            <ul>
              <li>Use the Services for any illegal purpose or in violation of any local, state, national, or international law</li>
              <li>License, sell, rent, lease, transfer, assign, distribute, host, or otherwise commercially exploit the Services</li>
              <li>Modify, make derivative works of, disassemble, reverse compile, or reverse engineer any part of the Services</li>
              <li>Access the Services in order to build a similar or competitive website, product, or service</li>
              <li>Copy, reproduce, distribute, republish, download, display, post, or transmit any part of the Services in any form or by any means</li>
            </ul>

            <h3>5. Payments and Billing</h3>
            <p>
              Certain aspects of the Services may require payment of fees. All fees are in U.S. dollars and are non-refundable. You agree to provide accurate and complete billing information, including legal name, address, telephone number, and payment method details. By submitting payment information, you authorize us to charge your payment method for all fees incurred.
            </p>

            <h3>6. Service Availability and Limitations</h3>
            <p>
              The availability and functionality of the Services depend on various factors, including satellite coverage, network connectivity, and hardware functionality. onSAT does not guarantee that the Services will be available at all times or that they will function without interruptions, delays, or imperfections.
            </p>

            <h3>7. Data Use and Privacy</h3>
            <p>
              Our collection and use of personal information is governed by our Privacy Policy, which is incorporated into these Terms by reference. By using the Services, you consent to the collection, use, and sharing of your information as detailed in our Privacy Policy.
            </p>

            <h3>8. Intellectual Property Rights</h3>
            <p>
              The Services and their original content, features, and functionality are and will remain the exclusive property of onSAT and its licensors. The Services are protected by copyright, trademark, and other laws of both the United States and foreign countries. Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of onSAT.
            </p>

            <h3>9. Limitation of Liability</h3>
            <p>
              To the maximum extent permitted by applicable law, in no event shall onSAT, its affiliates, or their respective directors, officers, employees, or agents be liable for any indirect, punitive, incidental, special, consequential, or exemplary damages, including without limitation damages for loss of profits, goodwill, use, data, or other intangible losses, arising out of or relating to your use of, or inability to use, the Services.
            </p>

            <h3>10. Indemnification</h3>
            <p>
              You agree to defend, indemnify, and hold harmless onSAT, its affiliates, and their respective directors, officers, employees, and agents from and against any and all claims, damages, obligations, losses, liabilities, costs or debt, and expenses arising from: (i) your use of and access to the Services; (ii) your violation of any term of these Terms; (iii) your violation of any third-party right, including without limitation any intellectual property right or privacy right; or (iv) any claim that your content caused damage to a third party.
            </p>

            <h3>11. Termination</h3>
            <p>
              We may terminate or suspend your access to all or part of the Services, with or without notice, for any conduct that we, in our sole discretion, believe violates these Terms or is harmful to other users of the Services, us, or third parties, or for any other reason. Upon termination, your right to use the Services will immediately cease.
            </p>

            <h3>12. Governing Law</h3>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of the State of California, without regard to its conflict of law principles. Any legal action or proceeding relating to your access to, or use of, the Services or these Terms shall be instituted in a state or federal court in San Francisco County, California.
            </p>

            <h3>13. Contact Information</h3>
            <p>
              If you have any questions about these Terms, please contact us at:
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
          <Button>Accept Terms</Button>
        </div>
      </div>
    </div>
  );
}