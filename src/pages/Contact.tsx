import { motion } from 'motion/react';
import { Phone, Mail, MapPin, MessageCircle, Clock, Calendar } from 'lucide-react';
import { BUSINESS_INFO, WHATSAPP_PREFILLED_MESSAGE } from '../constants';
import { InquiryForm } from '../components/InquiryForm';
import { SEO } from '../components/SEO';

export default function Contact() {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsapp.replace('+', '')}?text=${encodeURIComponent(WHATSAPP_PREFILLED_MESSAGE)}`;

  const contactMethods = [
    {
      title: "Call Us",
      value: BUSINESS_INFO.phone,
      href: `tel:${BUSINESS_INFO.phone}`,
      icon: <Phone size={20} />,
      color: "bg-blue-50 text-blue-600"
    },
    {
      title: "WhatsApp",
      value: "Chat on WhatsApp",
      href: whatsappUrl,
      icon: <MessageCircle size={20} />,
      color: "bg-green-50 text-green-600"
    },
    {
      title: "Email",
      value: BUSINESS_INFO.email,
      href: `mailto:${BUSINESS_INFO.email}`,
      icon: <Mail size={20} />,
      color: "bg-purple-50 text-purple-600"
    }
  ];

  return (
    <>
      <SEO title="Contact & Book Appointment" description={`Get in touch with ${BUSINESS_INFO.name}, Notary Public in Guwahati. Book an appointment for affidavits and attestation.`} />
      <div className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <div className="inline-block bg-notary-gold text-white px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-widest mb-6">
                Online Inquiry
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 leading-tight tracking-tight">Contact & <br/> Booking</h1>
              <p className="text-lg text-slate-600 mb-12 accent-border">
                Need to get a document notarized? Use the form below to share your requirements, or reach out directly.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                 {contactMethods.map((method) => (
                    <a 
                      key={method.title}
                      href={method.href}
                      target={method.title === "WhatsApp" ? "_blank" : undefined}
                      rel={method.title === "WhatsApp" ? "noopener noreferrer" : undefined}
                      className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-all group"
                    >
                      <div className={`w-10 h-10 ${method.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        {method.icon}
                      </div>
                      <h4 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-1">{method.title}</h4>
                      <p className="font-bold text-slate-900 truncate">{method.value}</p>
                    </a>
                 ))}
                 <div className="p-6 bg-brand-blue text-white rounded-2xl shadow-lg sm:col-span-2 flex items-center gap-6">
                    <div className="bg-white/20 p-3 rounded-lg">
                       <Clock size={24} />
                    </div>
                    <div>
                       <h4 className="font-bold">Operating Hours</h4>
                       <p className="text-sm text-white/80">Mon-Fri: {BUSINESS_INFO.officeHours.weekdays} | Sat: {BUSINESS_INFO.officeHours.saturday}</p>
                    </div>
                 </div>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4">
                   <div className="bg-slate-50 p-3 rounded-lg text-brand-blue shrink-0">
                     <MapPin size={20} />
                   </div>
                   <div>
                     <h4 className="font-bold text-slate-900">Our Office Address</h4>
                     <p className="text-sm text-slate-600">{BUSINESS_INFO.fullAddress}</p>
                   </div>
                </div>
                <div className="h-[300px] rounded-2xl overflow-hidden shadow-inner border border-slate-100 mt-6">
                   <iframe 
                    src={BUSINESS_INFO.mapEmbedUrl}
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true}
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Office Location"
                  ></iframe>
                </div>
              </div>
            </div>

            <div>
              <div className="card p-8 md:p-12 sticky top-32">
                <div className="mb-8">
                   <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Guest Inquiry Form</h2>
                   <p className="text-[10px] font-black text-notary-gold uppercase tracking-widest mt-1">Free Consultation Request</p>
                </div>
                <InquiryForm />
                <p className="mt-8 text-xs text-slate-400 text-center">
                  Usually replies within 2 hours during office timings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
