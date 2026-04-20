import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { BUSINESS_INFO, WHATSAPP_PREFILLED_MESSAGE } from '../constants';

export const InquiryForm = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Submission failed. Please try again.');
      }
      
      setSuccess(true);
    } catch (err: any) {
      console.error('Inquiry Error:', err);
      setError(err.message || 'Network error. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsapp.replace('+', '')}?text=${encodeURIComponent(WHATSAPP_PREFILLED_MESSAGE + ' - Urgent inquiry regarding my submission.')}`;
    
    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center p-8 bg-slate-50 border-2 border-notary-blue rounded-2xl"
      >
        <div className="w-16 h-16 bg-notary-blue text-white rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={32} />
        </div>
        <h3 className="text-2xl font-black text-slate-900 mb-2 uppercase tracking-tight">Inquiry Received!</h3>
        <p className="text-sm text-slate-600 mb-8 font-medium">
          Thank you. We will contact you shortly.
        </p>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-black text-notary-gold uppercase tracking-widest mb-4">Urgent Requirement?</p>
          <a 
            href={whatsappUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-whatsapp py-3 px-6 flex items-center justify-center gap-2 text-xs"
          >
            Message on WhatsApp Now
          </a>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-[10px] font-black text-slate-400 uppercase mb-1 tracking-widest">Full Name *</label>
          <input
            required
            name="name"
            type="text"
            placeholder="e.g. John Doe"
            className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:ring-2 focus:ring-notary-blue outline-none transition-all font-medium"
          />
        </div>
        <div>
          <label className="block text-[10px] font-black text-slate-400 uppercase mb-1 tracking-widest">Mobile Number *</label>
          <input
            required
            name="phone"
            type="tel"
            placeholder="e.g. +91 98765-43210"
            className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:ring-2 focus:ring-notary-blue outline-none transition-all font-medium"
          />
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-black text-slate-400 uppercase mb-1 tracking-widest">Email (Optional)</label>
        <input
          name="email"
          type="email"
          placeholder="e.g. john@example.com"
          className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:ring-2 focus:ring-notary-blue outline-none transition-all font-medium"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-[10px] font-black text-slate-400 uppercase mb-1 tracking-widest">Service Needed *</label>
          <select
            required
            name="service"
            className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:ring-2 focus:ring-notary-blue outline-none transition-all font-medium"
          >
            <option value="">Select a service</option>
            <option value="affidavit">Affidavit</option>
            <option value="declaration">Notarial Declaration</option>
            <option value="attestation">Document Attestation</option>
            <option value="agreement">Agreement Notarization</option>
            <option value="poa">Power of Attorney</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label className="block text-[10px] font-black text-slate-400 uppercase mb-1 tracking-widest">Preferred Date</label>
          <input
            name="date"
            type="date"
            className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:ring-2 focus:ring-notary-blue outline-none transition-all font-medium"
          />
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-black text-slate-400 uppercase mb-1 tracking-widest">Message / Document Details</label>
        <textarea
          name="message"
          rows={3}
          placeholder="Briefly describe your requirement..."
          className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:ring-2 focus:ring-notary-blue outline-none transition-all resize-none font-medium"
        ></textarea>
      </div>

      <div className="flex items-center gap-3 py-2">
        <input required type="checkbox" className="h-4 w-4 rounded border-slate-300 text-notary-blue focus:ring-notary-blue" id="consent" />
        <label htmlFor="consent" className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">
          I consent to being contacted for notary services.
        </label>
      </div>

      {error && <p className="text-red-500 text-xs font-bold uppercase tracking-widest">{error}</p>}

      <button
        disabled={loading}
        type="submit"
        className="w-full btn-blue py-4 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl uppercase tracking-widest text-xs"
      >
        {loading ? (
          <Loader2 className="animate-spin" size={20} />
        ) : (
          <>
            Submit Guest Inquiry
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              →
            </motion.span>
          </>
        )}
      </button>
    </form>
  );
};
