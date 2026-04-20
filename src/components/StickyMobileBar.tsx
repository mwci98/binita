import { Home, Phone, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, WHATSAPP_PREFILLED_MESSAGE } from '../constants';

export const StickyMobileBar = () => {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsapp.replace('+', '')}?text=${encodeURIComponent(WHATSAPP_PREFILLED_MESSAGE)}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 sticky-bar p-4 md:hidden">
      <div className="grid grid-cols-4 gap-4 items-center">
        <a
          href="/"
          className="flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors"
          aria-label="Home"
        >
          <Home size={22} />
        </a>
        <a
          href={`tel:${BUSINESS_INFO.phone}`}
          className="flex items-center justify-center text-notary-blue hover:opacity-80 transition-opacity"
          aria-label="Call Now"
        >
          <Phone size={22} />
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center text-[#25D366] hover:opacity-80 transition-opacity"
          aria-label="WhatsApp"
        >
          <MessageCircle size={22} />
        </a>
        <button
          onClick={() => window.open(BUSINESS_INFO.mapPlaceUrl, '_blank')}
          className="flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors"
          aria-label="Directions"
        >
          <MapPin size={22} />
        </button>
      </div>
    </div>
  );
};
