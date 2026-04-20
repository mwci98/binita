import { Phone, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, WHATSAPP_PREFILLED_MESSAGE } from '../constants';

export const StickyMobileBar = () => {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsapp.replace('+', '')}?text=${encodeURIComponent(WHATSAPP_PREFILLED_MESSAGE)}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 sticky-bar p-3 md:hidden">
      <div className="grid grid-cols-4 gap-4">
        <a
          href="/"
          className="flex flex-col items-center justify-center text-slate-400"
        >
          <div className="w-5 h-5 bg-slate-800 rounded-sm mb-1 opacity-40"></div>
          <span className="text-[9px] font-black uppercase tracking-tighter">Home</span>
        </a>
        <a
          href={`tel:${BUSINESS_INFO.phone}`}
          className="flex flex-col items-center justify-center text-notary-blue"
        >
          <div className="w-5 h-5 bg-notary-blue rounded-sm mb-1"></div>
          <span className="text-[9px] font-black uppercase tracking-tighter">Call Now</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center text-[#25D366]"
        >
          <div className="w-5 h-5 bg-[#25D366] rounded-sm mb-1"></div>
          <span className="text-[9px] font-black uppercase tracking-tighter">WhatsApp</span>
        </a>
        <button
          onClick={() => window.open(BUSINESS_INFO.mapUrl, '_blank')}
          className="flex flex-col items-center justify-center text-slate-400"
        >
          <div className="w-5 h-5 bg-slate-800 rounded-sm mb-1 opacity-40"></div>
          <span className="text-[9px] font-black uppercase tracking-tighter">Directions</span>
        </button>
      </div>
    </div>
  );
};
