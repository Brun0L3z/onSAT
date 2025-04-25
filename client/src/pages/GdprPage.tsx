import { useEffect } from "react";

export default function GdprPage() {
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
          <h1 className="text-5xl font-bold mb-8">GDPR Compliance</h1>
          <p className="text-xl max-w-3xl">
            onSAT is committed to protecting your data privacy rights and maintaining compliance with the General Data Protection Regulation (GDPR).
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto max-w-4xl py-16 px-4">
        <div className="space-y-12">
          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Commitment to GDPR</h2>
            <p className="text-gray-700 mb-6">
              At onSAT, we recognize the importance of data privacy and are fully committed to complying with the General Data Protection Regulation (GDPR). This EU regulation represents the strongest data protection rules globally, and we have implemented comprehensive measures to ensure compliance across all our operations.
            </p>
            <p className="text-gray-700">
              Our GDPR compliance program affects every aspect of our business, from how we collect and process data to how we respond to data subject requests and manage potential data breaches.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Data Protection Principles</h2>
            <p className="text-gray-700 mb-6">
              We adhere to the following key principles in our data processing activities:
            </p>
            <ul className="list-disc pl-6 space-y-3 text-gray-700">
              <li><strong>Lawfulness, fairness, and transparency</strong> - We process data legally, fairly, and with complete transparency about how we use personal data.</li>
              <li><strong>Purpose limitation</strong> - We collect data for specified, explicit, and legitimate purposes and do not process it in ways incompatible with those purposes.</li>
              <li><strong>Data minimization</strong> - We limit data collection to what is necessary for the purposes for which it is processed.</li>
              <li><strong>Accuracy</strong> - We take reasonable steps to ensure personal data is accurate and kept up to date.</li>
              <li><strong>Storage limitation</strong> - We retain data only for as long as necessary for the purposes for which it is processed.</li>
              <li><strong>Integrity and confidentiality</strong> - We process data securely, protecting against unauthorized or unlawful processing and accidental loss, destruction, or damage.</li>
              <li><strong>Accountability</strong> - We take responsibility for and can demonstrate compliance with all these principles.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Your Data Rights</h2>
            <p className="text-gray-700 mb-6">
              Under GDPR, individuals have enhanced rights regarding their personal data. We respect and facilitate the following rights:
            </p>
            <ul className="list-disc pl-6 space-y-3 text-gray-700">
              <li><strong>Right to be informed</strong> - We provide clear information about how we collect and use personal data.</li>
              <li><strong>Right of access</strong> - You can request a copy of your personal data that we process.</li>
              <li><strong>Right to rectification</strong> - You can request corrections to inaccurate or incomplete data.</li>
              <li><strong>Right to erasure</strong> - You can request deletion of your personal data under certain circumstances.</li>
              <li><strong>Right to restrict processing</strong> - You can request limits on how we use your data in certain circumstances.</li>
              <li><strong>Right to data portability</strong> - You can request your data in a structured, commonly used, and machine-readable format.</li>
              <li><strong>Right to object</strong> - You can object to our processing of your data under certain circumstances.</li>
              <li><strong>Rights related to automated decision making</strong> - You have rights regarding decisions made solely by automated means.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Data Protection Measures</h2>
            <p className="text-gray-700 mb-6">
              We have implemented robust measures to protect personal data:
            </p>
            <ul className="list-disc pl-6 space-y-3 text-gray-700">
              <li>Appointment of a Data Protection Officer (DPO)</li>
              <li>Comprehensive data protection impact assessments (DPIAs)</li>
              <li>Data protection by design and by default in our products and services</li>
              <li>Secure data processing agreements with all third-party processors</li>
              <li>Regular staff training on data protection principles and practices</li>
              <li>Technical measures including encryption, access controls, and regular security testing</li>
              <li>Documented policies and procedures for data handling</li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">International Data Transfers</h2>
            <p className="text-gray-700 mb-6">
              When we transfer personal data outside the European Economic Area (EEA), we ensure appropriate safeguards are in place through:
            </p>
            <ul className="list-disc pl-6 space-y-3 text-gray-700">
              <li>Standard Contractual Clauses (SCCs) approved by the European Commission</li>
              <li>Binding Corporate Rules where applicable</li>
              <li>Transfers to countries with an adequacy decision from the European Commission</li>
              <li>Additional technical safeguards to enhance data protection</li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Data Breach Procedures</h2>
            <p className="text-gray-700 mb-6">
              In the unlikely event of a data breach, we have established procedures to:
            </p>
            <ul className="list-disc pl-6 space-y-3 text-gray-700">
              <li>Detect and report breaches promptly</li>
              <li>Assess the potential impact on data subjects</li>
              <li>Notify relevant supervisory authorities within 72 hours when required</li>
              <li>Inform affected individuals when there is a high risk to their rights and freedoms</li>
              <li>Document all breaches and remedial actions taken</li>
            </ul>
          </section>
        </div>

        <div className="mt-16 p-8 bg-gray-100 rounded-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Contact Our Data Protection Officer</h3>
          <p className="text-gray-700 mb-6">
            For any questions about our GDPR compliance or to exercise your data rights, please contact our Data Protection Officer.
          </p>
          <a href="mailto:info@myonsat.com" className="inline-block bg-primary text-white py-3 px-6 rounded-md font-medium hover:bg-primary-dark transition-colors">
            info@myonsat.com
          </a>
        </div>
      </div>
    </div>
  );
}