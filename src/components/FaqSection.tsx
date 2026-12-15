import React, { useState } from 'react';
import { HelpCircle, MessageCircle, Minus, PhoneCall, Plus } from 'lucide-react';
import { GENERAL_FAQS, HOSPITAL_INFO } from '../data/hospitalData';

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section className="py-16 sm:py-24 bg-[#FAF9F6] border-t border-[#0F3D3E]/12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBF3F0] text-[#0F3D3E] text-xs font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="w-4 h-4 text-[#D95D39]" />
            <span>Patient Assistance &amp; FAQs</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A2421] font-heading">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-[#52605C]">
            Everything you need to know about OP timings, outstation same-day care, Aarogyasri /
            cashless support, and 24/7 trauma services at Amulya Hospital.
          </p>
        </div>

        <div className="space-y-3.5">
          {GENERAL_FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq.question}
                className="bg-white rounded-3xl border border-[#0F3D3E]/12 overflow-hidden shadow-xs transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-bold text-[#1A2421] text-sm sm:text-base hover:text-[#0F3D3E] transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="flex-1 font-heading">{faq.question}</span>
                  <div
                    className={`p-2 rounded-full shrink-0 ${
                      isOpen
                        ? 'bg-[#EBF3F0] text-[#0F3D3E]'
                        : 'text-[#52605C] bg-[#FAF9F6]'
                    }`}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-[#52605C] leading-relaxed border-t border-[#0F3D3E]/10 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Exact 4S Bottom Reception Strip */}
        <div className="mt-10 p-6 sm:p-7 rounded-3xl bg-white border border-[#0F3D3E]/12 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h4 className="text-sm font-bold text-[#1A2421] font-heading">
              Have a specific medical query?
            </h4>
            <p className="text-xs text-[#52605C] mt-0.5">
              Our reception and emergency desk is here to assist your family anytime.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={HOSPITAL_INFO.landlineHref}
              className="bg-[#0F3D3E] hover:bg-[#0A2B2C] text-white text-xs font-bold px-5 py-3 rounded-full shadow-md transition-all flex items-center gap-2"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Call Reception</span>
            </a>
            <a
              href={`https://wa.me/${HOSPITAL_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#D95D39] hover:bg-[#C24E2B] text-white text-xs font-bold px-5 py-3 rounded-full shadow-md transition-all flex items-center gap-2"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
