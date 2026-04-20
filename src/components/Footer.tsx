import { Link } from 'react-router-dom';
import { Gavel, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, WHATSAPP_PREFILLED_MESSAGE } from '../constants';

export const Footer = () => {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsapp.replace('+', '')}?text=${encodeURIComponent(WHATSAPP_PREFILLED_MESSAGE)}`;

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center font-bold text-white text-sm">
              BT
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-none text-white tracking-tight uppercase">{BUSINESS_INFO.name}</span>
              <span className="text-[10px] uppercase tracking-widest text-notary-gold font-bold">Notary Public</span>
            </div>
          </Link>
          <p className="text-sm leading-relaxed">
            Professional Notary Public services in Guwahati. Committed to legal integrity, precision, and reliable document attestation.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/" className="hover:text-brand-gold transition-colors">Home</Link></li>
            <li><Link to="/services" className="hover:text-brand-gold transition-colors">Our Services</Link></li>
            <li><Link to="/documents" className="hover:text-brand-gold transition-colors">Required Documents</Link></li>
            <li><Link to="/faqs" className="hover:text-brand-gold transition-colors">Frequently Asked Questions</Link></li>
            <li><Link to="/privacy" className="hover:text-brand-gold transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white font-bold mb-6">Connect With Us</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <Phone size={18} className="text-brand-gold shrink-0" />
              <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:text-white transition-colors">{BUSINESS_INFO.phone}</a>
            </li>
            <li className="flex items-start gap-3">
              <MessageCircle size={18} className="text-brand-gold shrink-0" />
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Chat on WhatsApp</a>
            </li>
            <li className="flex items-start gap-3">
              <Mail size={18} className="text-brand-gold shrink-0" />
              <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-white transition-colors">{BUSINESS_INFO.email}</a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-brand-gold shrink-0" />
              <span>{BUSINESS_INFO.fullAddress}</span>
            </li>
          </ul>
        </div>

        {/* Office Hours */}
        <div>
          <h4 className="text-white font-bold mb-6">Office Hours</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex justify-between">
              <span>Mon - Fri:</span>
              <span className="text-white">{BUSINESS_INFO.officeHours.weekdays}</span>
            </li>
            <li className="flex justify-between">
              <span>Sat:</span>
              <span className="text-white">{BUSINESS_INFO.officeHours.saturday}</span>
            </li>
            <li className="flex justify-between">
              <span>Sun:</span>
              <span className="text-white">{BUSINESS_INFO.officeHours.sunday}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
        <p>Disclaimer: Notary services are subject to verification of original documents and valid ID proofs.</p>
      </div>
    </footer>
  );
};
