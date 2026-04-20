import { motion } from 'motion/react';
import { Gavel, Award, ShieldCheck, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';
import { SEO } from '../components/SEO';

export default function About() {
  return (
    <>
      <SEO title="About" description={`Learn about ${BUSINESS_INFO.name}, a professional Notary Public serving Guwahati, Assam.`} />
      <div className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          >
            <div>
              <div className="inline-block bg-notary-gold text-white px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-widest mb-6">
                Professional Profile
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 leading-tight tracking-tight">Meet <br/> {BUSINESS_INFO.name}</h1>
              <div className="space-y-6 text-slate-600 leading-relaxed text-lg accent-border">
                <p>
                  {BUSINESS_INFO.name} is a registered Notary Public appointed by the Government, serving the community in Guwahati, Assam. With years of experience in the legal and notarial field, she has built a reputation for meticulous attention to detail and unwavering professional integrity.
                </p>
                <p>
                  Our office specializes in providing essential notarial services to individuals and businesses alike. Whether it's an urgent affidavit for a government application, attestation of educational certificates, or the formalization of complex agreements, we provide the legal certainty required for your documents.
                </p>
                <p>
                  Located in the Narengi area, we serve clients from all across Guwahati, providing both in-office consultations and home-visit options for those with limited mobility.
                </p>
              </div>

              <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
                 <div className="flex items-start gap-3">
                    <Award size={24} className="text-brand-gold shrink-0" />
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">Registered</h4>
                      <p className="text-xs text-slate-500">Authorized by Govt. of Assam</p>
                    </div>
                 </div>
                 <div className="flex items-start gap-3">
                    <ShieldCheck size={24} className="text-brand-gold shrink-0" />
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">Verified</h4>
                      <p className="text-xs text-slate-500">Certified Notarial Seal</p>
                    </div>
                 </div>
                 <div className="flex items-start gap-3">
                    <MapPin size={24} className="text-brand-gold shrink-0" />
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">Local</h4>
                      <p className="text-xs text-slate-500">Serving Guwahati</p>
                    </div>
                 </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/5] bg-slate-100 rounded-3xl overflow-hidden shadow-xl border-8 border-white">
                <img 
                  src="https://picsum.photos/seed/professional/800/1000" 
                  alt={BUSINESS_INFO.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-notary-blue text-white p-8 rounded-2xl shadow-2xl">
                 <div className="text-4xl font-black mb-1">10+</div>
                 <div className="text-[10px] uppercase tracking-widest font-black opacity-80">Years of Service</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
