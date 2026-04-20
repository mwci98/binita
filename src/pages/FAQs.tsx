import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, Search, HelpCircle } from 'lucide-react';
import { SEO } from '../components/SEO';

const faqs = [
  {
    question: "How long does the notarization process take?",
    answer: "Most straightforward notarial acts like attestation of documents or single-page affidavits take about 15-20 minutes, provided you have all the required original documents and identification proof."
  },
  {
    question: "Do I need to come in person for an affidavit?",
    answer: "Yes. For affidavits, statutory declarations, and signature verifications, the person signing the document must appear in person before the Notary Public for identity verification and to sign the document in their presence."
  },
  {
    question: "Can educational certificates be attested by a Notary Public?",
    answer: "Yes, notaries can provide certified copies of educational documents, which are accepted for many domestic applications and certain international submissions. Always check with the receiving authority if they require 'Gazetted' attestation or 'Notarial' attestation."
  },
  {
    question: "What is the difference between a Notary Public and an Oath Commissioner?",
    answer: "A Notary Public is appointed by the Government under the Notaries Act, 7852 and has broader powers, including international recognition of their seal. An Oath Commissioner is usually appointed by a High Court for specific legal proceedings within that court's jurisdiction."
  },
  {
    question: "Do you provide home visit services in Guwahati?",
    answer: "Yes, for senior citizens or individuals with health issues who cannot visit the office, we can arrange home visits in the Guwahati area. Please call or WhatsApp us to discuss the convenience and additional charges if applicable."
  },
  {
    question: "Which ID proof should I bring?",
    answer: "Aadhaar Card is usually preferred for address and identity proof. Other valid options include Passport, Voter ID Card, or PAN Card. Please ensure the ID is original and not a digital copy on your phone."
  }
];

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <SEO title="FAQs" description="Frequently asked questions about Notary Public services, document attestation, and affidavits in Guwahati." />
      <div className="pt-32 pb-24 min-h-screen">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Common Questions</h1>
            <p className="text-lg text-slate-600">Everything you need to know about our notary services and legal document processing.</p>
          </div>

          <div className="relative mb-12">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search your question..."
              className="w-full pl-12 pr-6 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-brand-blue outline-none transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="space-y-4">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, index) => (
                <div key={index} className="border border-slate-100 rounded-2xl overflow-hidden bg-white shadow-sm">
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors"
                  >
                    <span className="font-bold text-slate-900 pr-8">{faq.question}</span>
                    <div className={`shrink-0 text-brand-blue transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}>
                      {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                    </div>
                  </button>
                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="p-6 pt-0 text-slate-600 leading-relaxed bg-slate-50/50">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))
            ) : (
              <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dotted border-slate-200">
                <HelpCircle size={48} className="mx-auto text-slate-300 mb-4" />
                <p className="text-slate-500">No matching questions found. Please try a different term or contact us directly.</p>
              </div>
            )}
          </div>

          {/* FAQ Schema */}
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": faqs.map(faq => ({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": faq.answer
                }
              }))
            })}
          </script>
        </div>
      </div>
    </>
  );
}
