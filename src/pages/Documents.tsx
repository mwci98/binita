import { motion } from 'motion/react';
import { ClipboardList, AlertCircle, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO, WHATSAPP_PREFILLED_MESSAGE } from '../constants';
import { SEO } from '../components/SEO';

export default function Documents() {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsapp.replace('+', '')}?text=${encodeURIComponent(WHATSAPP_PREFILLED_MESSAGE)}`;

  const requirements = [
    {
      title: "Original Documents",
      description: "Always bring the original documents that need to be notarized or attested. Notaries cannot attest copies without verifying the originals.",
      icon: <ClipboardList className="text-brand-blue" size={24} />
    },
    {
      title: "Valid Photo ID",
      description: "A valid government-issued photo ID is mandatory. Aadhaar Card, PAN Card, Voter ID, or Passport are accepted proofs of identity.",
      icon: <ShieldCheck className="text-brand-blue" size={24} />
    },
    {
      title: "Presence of Signatories",
      description: "For affidavits and agreements, the person(s) signing the document must be physically present before the Notary Public.",
      icon: <AlertCircle className="text-brand-blue" size={24} />
    },
    {
      title: "Witnesses (If Required)",
      description: "Certain documents require witnesses. Please check your document requirements and ensure witnesses are present with their valid IDs.",
      icon: <AlertCircle className="text-brand-blue" size={24} />
    }
  ];

  return (
    <>
      <SEO title="Documents Required" description="Check the mandatory documents and IDs you should bring for your notary appointment in Guwahati." />
      <div className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">What Should You Bring?</h1>
            <p className="text-lg text-slate-600">
              To ensure a smooth and efficient notarial process, please review the requirements below before visiting our office or booking an appointment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {requirements.map((req, i) => (
              <motion.div 
                key={req.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex gap-6 p-8 bg-slate-50 rounded-2xl border border-slate-100"
              >
                <div className="bg-white p-3 rounded-xl shadow-sm h-fit shrink-0">
                  {req.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{req.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{req.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="bg-brand-gold-light/30 border border-brand-gold/20 rounded-3xl p-8 md:p-12">
            <div className="flex flex-col lg:flex-row gap-12 items-center">
              <div className="flex-grow">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                  <AlertCircle className="text-brand-gold" size={32} />
                  Important Note for Clients
                </h2>
                <p className="text-slate-700 leading-relaxed mb-6">
                   Different legal procedures have specific drafting requirements. We strongly recommend sending a photo of your draft or document on WhatsApp before coming to the office. This helps us confirm if everything is in order and saves you time.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary flex items-center gap-2">
                    <MessageCircle size={20} /> Verify on WhatsApp
                  </a>
                  <a href={`tel:${BUSINESS_INFO.phone}`} className="btn-secondary !border-brand-blue !text-brand-blue flex items-center gap-2">
                    <Phone size={20} /> Call for Info
                  </a>
                </div>
              </div>
              <div className="shrink-0">
                 <div className="bg-white p-2 rounded-2xl shadow-lg border border-slate-100">
                    <img 
                      src="https://picsum.photos/seed/docs/400/300" 
                      alt="Legal Documents" 
                      className="rounded-xl"
                      referrerPolicy="no-referrer"
                    />
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function ShieldCheck({ size, className }: { size: number, className: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
