import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";

export default function CookiesPage() {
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
          <h1 className="text-4xl font-bold mb-4">Cookie Policy</h1>
          <p className="text-lg opacity-90">
            Last updated: March 23, 2025
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto max-w-4xl py-16 px-4">
        <div className="bg-white rounded-xl shadow-sm p-8 mb-10">
          <div className="prose prose-blue max-w-none">
            <h2>Cookie Policy for onSAT</h2>
            <p>
              This Cookie Policy explains how onSAT ("we", "us", or "our") uses cookies and similar technologies on our website, web applications, and services (collectively, the "Services"). This Cookie Policy should be read alongside our Privacy Policy, which explains how we use personal information.
            </p>

            <h3>1. What Are Cookies?</h3>
            <p>
              Cookies are small text files that are stored on your browser or device when you visit a website. They allow the website to recognize your device and remember information about your visit, such as your preferences, settings, and how you use the website.
            </p>
            <p>
              We use other similar technologies that store or access information on your device, such as:
            </p>
            <ul>
              <li><strong>Pixels/Web Beacons:</strong> Small transparent images embedded in web pages that track your activity</li>
              <li><strong>Local Storage:</strong> A component that allows websites to store data locally on your device</li>
              <li><strong>Session Storage:</strong> Similar to local storage but data is cleared when the browsing session ends</li>
            </ul>
            <p>
              In this policy, we refer to all these technologies collectively as "cookies."
            </p>

            <h3>2. Types of Cookies We Use</h3>
            <p>
              We use different types of cookies for various purposes:
            </p>
            
            <h4>2.1 Essential Cookies</h4>
            <p>
              These cookies are necessary for the Services to function properly. They enable core functionality such as security, network management, and account access. You cannot disable these cookies through our preference center, but you can block them by changing your browser settings.
            </p>
            <p>
              Examples include:
            </p>
            <ul>
              <li>Authentication cookies that identify you when you log in</li>
              <li>Security cookies that help maintain the security of our Services</li>
              <li>Session cookies that remember your preferences during your visit</li>
            </ul>

            <h4>2.2 Analytics and Performance Cookies</h4>
            <p>
              These cookies help us understand how visitors interact with our Services by collecting and reporting information anonymously. They help us improve the quality and performance of our Services.
            </p>
            <p>
              Examples include:
            </p>
            <ul>
              <li>Google Analytics cookies that track page views and user paths</li>
              <li>Performance cookies that measure load times and response rates</li>
              <li>Error monitoring cookies that help us identify technical issues</li>
            </ul>

            <h4>2.3 Functionality Cookies</h4>
            <p>
              These cookies enhance the functionality of our Services by storing your preferences. They may be set by us or by third-party providers whose services we have added to our pages.
            </p>
            <p>
              Examples include:
            </p>
            <ul>
              <li>Language preference cookies</li>
              <li>Region/location preference cookies</li>
              <li>Customization cookies that remember your settings</li>
            </ul>

            <h4>2.4 Targeting and Advertising Cookies</h4>
            <p>
              These cookies record your visit to our Services, the pages you have visited, and the links you have followed. They are used to deliver advertisements that are more relevant to you and your interests. They may also be used to limit the number of times you see an advertisement and to measure the effectiveness of advertising campaigns.
            </p>
            <p>
              Examples include:
            </p>
            <ul>
              <li>Social media cookies that enable sharing functionality</li>
              <li>Advertising cookies from third-party ad networks</li>
              <li>Retargeting cookies that show you relevant ads based on your browsing history</li>
            </ul>

            <h3>3. Third-Party Cookies</h3>
            <p>
              Some cookies are placed by third parties on our Services. These third parties include analytics providers, advertising networks, and social media platforms. We do not control how these third parties use cookies, and their use is subject to their own privacy policies.
            </p>
            <p>
              Third parties that may place cookies through our Services include:
            </p>
            <ul>
              <li>Google Analytics</li>
              <li>LinkedIn</li>
              <li>Facebook/Meta</li>
              <li>Twitter/X</li>
              <li>HubSpot</li>
            </ul>

            <h3>4. Managing Cookies</h3>
            <p>
              You can manage cookies through your browser settings. Most browsers allow you to refuse to accept cookies and to delete cookies. The methods for doing so vary by browser and version. You can obtain information about blocking and deleting cookies for some commonly used browsers via the links below:
            </p>
            <ul>
              <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer">Google Chrome</a></li>
              <li><a href="https://support.mozilla.org/en-US/kb/enable-and-disable-cookies-website-preferences" target="_blank" rel="noopener noreferrer">Mozilla Firefox</a></li>
              <li><a href="https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac" target="_blank" rel="noopener noreferrer">Apple Safari</a></li>
              <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer">Microsoft Edge</a></li>
            </ul>

            <h3>5. Your Cookie Preferences</h3>
            <p>
              When you first visit our Services, you will be presented with a cookie banner giving you the option to accept or customize your cookie preferences. You can change your preferences at any time by clicking the "Cookie Settings" link in the footer of our website.
            </p>
            <p>
              Please note that blocking some types of cookies may impact your experience of our Services and the functionality we can offer.
            </p>

            <h3>6. Changes to Our Cookie Policy</h3>
            <p>
              We may update this Cookie Policy from time to time. The most current version will be posted on our website with the effective date. We encourage you to review this Cookie Policy periodically.
            </p>

            <h3>7. Contact Information</h3>
            <p>
              If you have questions or concerns about this Cookie Policy or our use of cookies, please contact us at:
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

        <div className="bg-white rounded-xl shadow-sm p-8 mb-10">
          <h3 className="text-xl font-bold mb-6">Cookie Preferences</h3>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <Checkbox id="essential" defaultChecked disabled />
              <div>
                <label htmlFor="essential" className="text-base font-medium">
                  Essential Cookies
                </label>
                <p className="text-gray-500 text-sm">
                  These cookies are necessary for the website to function and cannot be switched off. They are usually only set in response to actions made by you which amount to a request for services.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Checkbox id="analytics" defaultChecked />
              <div>
                <label htmlFor="analytics" className="text-base font-medium">
                  Analytics and Performance Cookies
                </label>
                <p className="text-gray-500 text-sm">
                  These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Checkbox id="functional" defaultChecked />
              <div>
                <label htmlFor="functional" className="text-base font-medium">
                  Functionality Cookies
                </label>
                <p className="text-gray-500 text-sm">
                  These cookies enable the website to provide enhanced functionality and personalization such as remembering your preferences.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Checkbox id="advertising" />
              <div>
                <label htmlFor="advertising" className="text-base font-medium">
                  Targeting and Advertising Cookies
                </label>
                <p className="text-gray-500 text-sm">
                  These cookies may be set through our site by our advertising partners to build a profile of your interests and show you relevant adverts on other sites.
                </p>
              </div>
            </div>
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
          <Button>Save Preferences</Button>
        </div>
      </div>
    </div>
  );
}