import { useEffect } from "react";

export default function SecurityPage() {
  // Change navbar background on this page
  useEffect(() => {
    document.body.classList.add('secondary-page');
    return () => {
      document.body.classList.remove('secondary-page');
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-primary text-white py-32 px-4">
        <div className="container mx-auto max-w-6xl">
          <h1 className="text-5xl font-bold mb-8">Security Commitment</h1>
          <p className="text-xl max-w-3xl">
            At onSAT, we prioritize the security of your data and fleet assets with industry-leading protocols and continuous monitoring.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto max-w-4xl py-16 px-4">
        <div className="space-y-12">
          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Security Approach</h2>
            <p className="text-gray-700 mb-6">
              onSAT implements a comprehensive security framework designed to protect your data and connected assets at every level. We employ multiple layers of security measures, from secure hardware components to robust cloud infrastructure and end-to-end encryption.
            </p>
            <p className="text-gray-700 mb-6">
              Our dedication to security is not just a feature but a core principle that guides our product development, operations, and customer service.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Data Protection</h2>
            <p className="text-gray-700 mb-6">
              We implement the following measures to ensure the highest standards of data protection:
            </p>
            <ul className="list-disc pl-6 space-y-3 text-gray-700">
              <li>End-to-end encryption for all data transmission</li>
              <li>Multi-factor authentication for account access</li>
              <li>Role-based access controls for organizational data</li>
              <li>Regular security audits and vulnerability assessments</li>
              <li>Secure data centers with 24/7 monitoring</li>
              <li>Automated threat detection and prevention systems</li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Physical Security</h2>
            <p className="text-gray-700 mb-6">
              Our hardware and tracking devices are designed with security as a priority:
            </p>
            <ul className="list-disc pl-6 space-y-3 text-gray-700">
              <li>Tamper-resistant device enclosures</li>
              <li>Secure boot processes to prevent unauthorized firmware</li>
              <li>Encrypted local storage on devices</li>
              <li>Regular security patches and updates</li>
              <li>Device authentication protocols to prevent spoofing</li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Compliance and Certifications</h2>
            <p className="text-gray-700 mb-6">
              onSAT maintains compliance with international security standards and regulations:
            </p>
            <ul className="list-disc pl-6 space-y-3 text-gray-700">
              <li>ISO 27001 certified information security management</li>
              <li>GDPR compliance for data protection</li>
              <li>SOC 2 Type II attestation</li>
              <li>Regular penetration testing by independent security firms</li>
              <li>Compliance with industry-specific regulations for transportation and logistics</li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Security Incident Response</h2>
            <p className="text-gray-700 mb-6">
              In the unlikely event of a security incident, our dedicated security team follows a comprehensive incident response plan:
            </p>
            <ul className="list-disc pl-6 space-y-3 text-gray-700">
              <li>24/7 security operations center</li>
              <li>Rapid incident containment and mitigation</li>
              <li>Transparent communication with affected customers</li>
              <li>Thorough post-incident analysis and improvements</li>
              <li>Collaboration with relevant authorities when necessary</li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Security Commitments</h2>
            <p className="text-gray-700 mb-6">
              We're committed to maintaining the highest security standards through:
            </p>
            <ul className="list-disc pl-6 space-y-3 text-gray-700">
              <li>Regular security training for all employees</li>
              <li>Continuous monitoring and improvement of security measures</li>
              <li>Transparent security practices and communications</li>
              <li>Investment in advanced security technologies</li>
              <li>Collaborative approach to security with customers and partners</li>
            </ul>
          </section>
        </div>

        <div className="mt-16 p-8 bg-gray-100 rounded-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Contact Our Security Team</h3>
          <p className="text-gray-700 mb-6">
            For any security-related questions or to report potential security issues, please contact our dedicated security team.
          </p>
          <a href="mailto:security@onsat.com" className="inline-block bg-primary text-white py-3 px-6 rounded-md font-medium hover:bg-primary-dark transition-colors">
            security@onsat.com
          </a>
        </div>
      </div>
    </div>
  );
}