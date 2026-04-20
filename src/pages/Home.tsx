import { motion } from 'motion/react';
import { Phone, MessageCircle, ArrowRight, Gavel, FileCheck, ShieldCheck, Clock, MapPin, ChevronRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS_INFO, SERVICES, WHATSAPP_PREFILLED_MESSAGE } from '../constants';
import { SEO } from '../components/SEO';
import { InquiryForm } from '../components/InquiryForm';

export default function Home() {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsapp.replace('+', '')}?text=${encodeURIComponent(WHATSAPP_PREFILLED_MESSAGE)}`;

  return (
    <>
      <SEO />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 opacity-5">
          <Gavel size={600} />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-notary-gold text-white px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest mb-6">
              <ShieldCheck size={14} />
              Registered Notary Public
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.05] tracking-tight mb-8">
              Trusted Notary <br/>
              <span className="text-notary-blue">Public in Guwahati.</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-lg accent-border leading-relaxed">
              Professional assistance for affidavits, declarations, attestations, certified copies, and all document-related notarial work in Assam.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact" className="btn-blue flex items-center justify-center gap-3 py-4 shadow-lg hover:shadow-xl px-10">
                <ArrowRight size={18} /> Book Appointment
              </Link>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp flex items-center justify-center gap-3 py-4 shadow-lg hover:shadow-xl px-10">
                <MessageCircle size={20} /> Chat on WhatsApp
              </a>
            </div>

            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200">
                     <img src={`https://picsum.photos/seed/legal${i}/100/100`} className="rounded-full w-full h-full object-cover" alt="Client" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <span className="font-bold block text-slate-900">500+ Clients Assisted</span>
                <span className="text-slate-500">Trusted locally in Guwahati</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative lg:h-[500px]"
          >
            <div className="bg-brand-blue rounded-3xl overflow-hidden shadow-2xl h-full rotate-2 lg:rotate-6">
              <img 
                src="https://picsum.photos/seed/notary/800/1000" 
                alt="Notary Services" 
                className="w-full h-full object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Trust Badges */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl max-w-[240px]">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-green-100 text-green-600 p-2 rounded-full">
                  <Check size={20} />
                </div>
                <span className="font-bold text-slate-900">Verified Identity</span>
              </div>
              <p className="text-xs text-slate-500">All submissions are handled with strict privacy protocols and legal compliance.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats/Action Bar */}
      <section className="bg-slate-50 py-10 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-brand-blue text-2xl font-bold">10+</h3>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Years Practice</p>
          </div>
          <div className="text-center md:text-left">
            <h3 className="text-brand-blue text-2xl font-bold">Fast</h3>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Turnaround</p>
          </div>
          <div className="text-center md:text-left">
            <h3 className="text-brand-blue text-2xl font-bold">Home</h3>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Service Available</p>
          </div>
          <div className="text-center md:text-left">
            <h3 className="text-brand-blue text-2xl font-bold">Assam</h3>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Govt Registered</p>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Our Representative Services</h2>
            <p className="text-slate-600">Expert notarial assistance for all your legal verification needs in Guwahati and surrounding areas.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, i) => (
              <motion.div 
                key={service.id}
                whileHover={{ y: -5 }}
                className="card p-6 group"
              >
                <div className="text-notary-blue font-black text-lg mb-2 uppercase tracking-tight">
                  {service.title}
                </div>
                <p className="text-xs text-slate-500 uppercase font-black tracking-widest mb-6">
                  Notarial Service
                </p>
                <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <Link to="/services" className="text-notary-blue text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all border-b-2 border-notary-blue w-fit pb-1">
                  Learn More <ChevronRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link to="/services" className="btn-secondary py-3 px-8">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-950 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white rounded-full"></div>
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] border border-white rounded-full"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-8">Professional Integrity Meets Excellence</h2>
            <p className="text-slate-400 mb-12 leading-relaxed">
              Legal documents are the foundation of your rights and transactions. We ensure every stamp and signature carries the weight of authenticity it deserves.
            </p>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-brand-gold/20 text-brand-gold rounded-full flex items-center justify-center shrink-0">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2">Legal Compliance</h4>
                  <p className="text-sm text-slate-400">Strict adherence to the Notaries Act and government regulations.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-brand-gold/20 text-brand-gold rounded-full flex items-center justify-center shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2">Timely Service</h4>
                  <p className="text-sm text-slate-400">We respect your time. Get your documents processed with minimal delay.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-brand-gold/20 text-brand-gold rounded-full flex items-center justify-center shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2">Central Location</h4>
                  <p className="text-sm text-slate-400">Conveniently located near Narengi with easy access and home visit options.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 backdrop-blur-sm">
            <h3 className="text-2xl font-bold mb-8">Get Your Questions Answered</h3>
            <p className="text-slate-400 mb-8 text-sm italic">"Quick response and professional work. Highly recommended for any notary service in Guwahati." - Local Client</p>
            <div className="space-y-4">
               <InquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 h-[400px] rounded-3xl overflow-hidden shadow-lg border border-slate-100">
               <iframe 
                src={BUSINESS_INFO.mapUrl}
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true}
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Office Location"
              ></iframe>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Visit Our Office</h2>
              <p className="text-slate-600 mb-8">Located in the heart of Guwahati, we are easily reachable for your urgent notarial requirements.</p>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                   <div className="bg-slate-50 p-3 rounded-lg text-brand-blue">
                     <MapPin size={20} />
                   </div>
                   <div>
                     <h4 className="font-bold text-slate-900">Address</h4>
                     <p className="text-sm text-slate-600">{BUSINESS_INFO.fullAddress}</p>
                   </div>
                </div>
                <div className="flex gap-4">
                   <div className="bg-slate-50 p-3 rounded-lg text-brand-blue">
                     <Phone size={20} />
                   </div>
                   <div>
                     <h4 className="font-bold text-slate-900">Call Directly</h4>
                     <p className="text-sm text-slate-600">{BUSINESS_INFO.phone}</p>
                   </div>
                </div>
              </div>
              
              <div className="mt-10">
                <a 
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS_INFO.fullAddress)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2"
                >
                  Get Directions <MapPin size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment Form Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="inline-block bg-notary-gold text-white px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-widest mb-6">
                Online Booking
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 leading-tight tracking-tight">Book An <br/> Appointment</h2>
              <p className="text-lg text-slate-600 mb-10 accent-border">
                Submit an inquiry and we'll get back to you to confirm your slot. For urgent matters, please use WhatsApp directly.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                  <div className="w-10 h-10 bg-notary-blue/10 text-notary-blue rounded-full flex items-center justify-center font-bold">1</div>
                  <p className="text-sm font-bold text-slate-700">Enter your basic document details</p>
                </div>
                <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                  <div className="w-10 h-10 bg-notary-blue/10 text-notary-blue rounded-full flex items-center justify-center font-bold">2</div>
                  <p className="text-sm font-bold text-slate-700">Choose your preferred service & date</p>
                </div>
                <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                  <div className="w-10 h-10 bg-notary-blue/10 text-notary-blue rounded-full flex items-center justify-center font-bold">3</div>
                  <p className="text-sm font-bold text-slate-700">Get a callback same day for confirmation</p>
                </div>
              </div>
            </div>
            <div className="card p-8 bg-white">
              <InquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-notary-blue rounded-3xl p-12 md:p-20 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-none tracking-tighter">Need Urgent Notary Service?</h2>
              <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10 font-bold uppercase tracking-widest">
                Contact us now via WhatsApp or call to discuss your requirements.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center font-bold">
                <a href={`tel:${BUSINESS_INFO.phone}`} className="bg-white text-notary-blue px-10 py-5 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-xl">
                  <Phone size={20} /> CALL NOW
                </a>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white px-10 py-5 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-xl">
                  <MessageCircle size={20} /> CHAT ON WHATSAPP
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
