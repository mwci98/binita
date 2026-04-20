import { SEO } from '../components/SEO';
import { BUSINESS_INFO } from '../constants';

export default function Privacy() {
  return (
    <>
      <SEO title="Privacy Policy" />
      <div className="pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl font-bold text-slate-900 mb-8">Privacy Policy</h1>
          <div className="prose prose-slate max-w-none space-y-6 text-slate-600">
            <p><strong>Effective Date: {new Date().toLocaleDateString()}</strong></p>
            
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Introduction</h2>
              <p>
                At {BUSINESS_INFO.name}, Notary Public, we respect your privacy and are committed to protecting your personal data. This privacy policy informs you about how we handle your personal data when you visit our website or inquire about our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Data We Collect</h2>
              <p>
                We may collect, use, and store the following types of personal data when you use our guest inquiry form:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Full Name</li>
                <li>Mobile Number</li>
                <li>Email Address (if provided)</li>
                <li>Service Requirements and Document Details</li>
                <li>Preferred appointment dates</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">3. How We Use Your Data</h2>
              <p>
                We use your data solely for the following purposes:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>To contact you regarding your inquiry.</li>
                <li>To discuss document requirements for your notary appointment.</li>
                <li>To schedule and confirm appointments.</li>
                <li>To comply with legal record-keeping requirements for notarial acts.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Data Security</h2>
              <p>
                We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used, or accessed in an unauthorized way. We do not sell or share your data with third-party marketing agencies.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Confidentiality</h2>
              <p>
                As a Notary Public office, we maintain strict professional confidentiality regarding all documents and information shared during the course of our official duties, as governed by the Notaries Act and relevant legal frameworks.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Contact Us</h2>
              <p>
                If you have any questions about this privacy policy or our data practices, please contact us at {BUSINESS_INFO.email}.
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
