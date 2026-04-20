import { motion } from 'motion/react';
import { FileCheck, ShieldCheck, ArrowRight, Gavel, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICES, BUSINESS_INFO } from '../constants';
import { SEO } from '../components/SEO';

export default function Services() {
  return (
    <>
      <SEO title="Our Services" description="Explore our range of notarial services including affidavits, certified copy attestation, and more in Guwahati." />
      <div className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-16">
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 leading-tight tracking-tight">Our Notarial <br/> Services</h1>
            <p className="text-lg text-slate-600 accent-border">
              We provide a comprehensive range of notary services recognized by legal and governmental authorities. Our focus is on accuracy, speed, and strict compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card p-8 h-full flex flex-col"
              >
                <div className="text-notary-blue font-black text-2xl mb-2 uppercase tracking-tighter">
                  {service.title}
                </div>
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-8">
                  Official Verification
                </p>
                <p className="text-slate-600 mb-8 flex-grow leading-relaxed text-sm">
                  {service.description}
                </p>
                <Link to="/contact" className="btn-blue text-center py-3 text-xs uppercase tracking-widest shadow-lg">
                  Inquire Now
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Detailed breakdown */}
          <div className="mt-32 space-y-32">
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
               <div className="bg-slate-50 p-8 md:p-12 rounded-3xl">
                  <Gavel size={48} className="text-brand-blue mb-8" />
                  <h2 className="text-3xl font-bold text-slate-900 mb-6">Notarization of Affidavits</h2>
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    We expertly handle all types of affidavits required for official purposes, including:
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {['Gap Certificate', 'Name Correction', 'Address Proof', 'Marriage', 'Property Sales', 'Indemnity Bonds'].map(item => (
                      <li key={item} className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-gold"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
               </div>
               <div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-6">Certified Copies & Attestation</h2>
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    Ensure your copies are as good as the originals in the eyes of the law. We provide certified copy attestation for:
                  </p>
                  <div className="space-y-4">
                    <div className="flex gap-4 p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                      <div className="bg-white p-2 rounded-lg shadow-sm text-brand-blue shrink-0">
                        <ShieldCheck size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">Educational Documents</h4>
                        <p className="text-sm text-slate-500">Degree certificates, mark sheets, and diplomas for domestic and international use.</p>
                      </div>
                    </div>
                    <div className="flex gap-4 p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                      <div className="bg-white p-2 rounded-lg shadow-sm text-brand-blue shrink-0">
                        <FileText size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">Government Identity Proofs</h4>
                        <p className="text-sm text-slate-500">Aadhaar, Voter ID, PAN Card, and Passport copies for verified submissions.</p>
                      </div>
                    </div>
                  </div>
               </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
