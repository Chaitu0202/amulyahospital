import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
  Send,
} from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-14 sm:py-24 bg-white border-t border-[#0F3D3E]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBF3F0] text-[#0F3D3E] text-xs font-bold uppercase tracking-wider mb-3">
            <MapPin className="w-4 h-4 text-[#D95D39]" />
            <span>Visit Us in Eluru</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1A2421] font-heading">
            Hospital Location &amp; Direct Contacts
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#52605C]">
            Centrally situated at Rama Mahal Centre, Gentsgate Road in Ramachandra Rao Pet, Eluru —
            easily reachable from Eluru Railway Station, Bus Stand, and NH-16.
          </p>
        </div>

        {/* Equal-height 12-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 5 Columns: Contact & Directions Card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="bg-[#FAF9F6] rounded-3xl p-6 sm:p-7 border border-[#0F3D3E]/12 shadow-sm space-y-5 flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-[#0F3D3E] text-white flex items-center justify-center shrink-0 shadow-md">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-[#1A2421] font-heading">
                      {HOSPITAL_INFO.name}
                    </h3>
                    <div className="text-xs font-bold text-[#D95D39]">
                      {HOSPITAL_INFO.subtitle}
                    </div>
                    <p className="text-xs text-[#52605C] mt-1 leading-relaxed">
                      {HOSPITAL_INFO.addressFull}
                    </p>
                    <div className="text-xs font-semibold text-[#1A2421] mt-1">
                      Landmark:{' '}
                      <span className="text-[#0F3D3E]">{HOSPITAL_INFO.landmark}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#0F3D3E]/12 space-y-3 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="text-[#52605C] font-medium">24/7 Emergency &amp; Landline:</span>
                    <a
                      href={HOSPITAL_INFO.landlineHref}
                      className="font-bold text-[#DC2626] hover:underline tabular-nums"
                    >
                      {HOSPITAL_INFO.landline}
                    </a>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="text-[#52605C] font-medium">WhatsApp &amp; Mobile Desk:</span>
                    <a
                      href={`https://wa.me/${HOSPITAL_INFO.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#0F3D3E] hover:underline tabular-nums"
                    >
                      {HOSPITAL_INFO.whatsappDisplay}
                    </a>
                  </div>
                  <div className="flex flex-wrap items-start justify-between gap-1.5">
                    <span className="text-[#52605C] font-medium">OP Timings:</span>
                    <div className="sm:text-right tabular-nums">
                      <span className="font-bold text-[#1A2421] block">
                        Mon – Sat: 9:00 AM – 9:00 PM
                      </span>
                      <span className="text-[#52605C] text-[11px] block">
                        Break: 1:00 PM – 3:30 PM
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-start justify-between gap-1.5">
                    <span className="text-[#52605C] font-medium">Official Email:</span>
                    <div className="sm:text-right">
                      <a
                        href={`mailto:${HOSPITAL_INFO.emailPrimary}`}
                        className="font-semibold text-[#0F3D3E] hover:underline block"
                      >
                        {HOSPITAL_INFO.emailPrimary}
                      </a>
                      <a
                        href={`mailto:${HOSPITAL_INFO.emailSecondary}`}
                        className="text-[11px] text-[#52605C] hover:underline block"
                      >
                        {HOSPITAL_INFO.emailSecondary}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={HOSPITAL_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#D95D39] hover:bg-[#C24E2B] text-white font-bold py-3 rounded-full text-xs transition-all shadow-md"
              >
                <Navigation className="w-4 h-4 shrink-0" />
                <span>Open in Google Maps (Get Directions)</span>
              </a>
            </div>

            <div className="bg-[#FAF9F6] rounded-3xl p-5 sm:p-6 border border-[#0F3D3E]/12 text-xs space-y-2">
              <div className="font-bold text-[#0F3D3E] flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#D95D39] shrink-0" />
                <span>How to Reach Amulya Hospital, Eluru</span>
              </div>
              <p className="text-[#52605C] leading-relaxed">
                <strong className="text-[#1A2421]">From Eluru Railway Station / Bus Stand:</strong>{' '}
                5–10 minutes via Gentsgate Road toward Rama Mahal Centre, Ramachandra Rao Pet.
              </p>
              <p className="text-[#52605C] leading-relaxed">
                <strong className="text-[#1A2421]">From NH-16 (Tadepalligudem / Vijayawada):</strong>{' '}
                Easy access into Ramachandra Rao Pet with patient drop-off bay at the main entrance.
              </p>
            </div>
          </div>

          {/* Right 7 Columns: Live Google Maps Embed + Quick Hospital Inquiry Form */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="rounded-3xl overflow-hidden border border-[#0F3D3E]/15 shadow-sm bg-[#EBF3F0] h-64 sm:h-72 lg:flex-1 lg:min-h-[260px]">
              <iframe
                title="Amulya Hospital Eluru Location Map"
                src={HOSPITAL_INFO.mapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="bg-[#FAF9F6] rounded-3xl p-6 sm:p-7 border border-[#0F3D3E]/12 shadow-sm">
              <h3 className="text-lg font-bold text-[#1A2421] font-heading mb-1">
                Have a Question or Need Information?
              </h3>
              <p className="text-xs text-[#52605C] mb-4">
                Leave a quick note for our Amulya Hospital patient coordinator. We will call you
                back promptly.
              </p>

              {submitted ? (
                <div className="bg-[#EBF3F0] border border-[#0F3D3E]/20 text-[#0F3D3E] p-4 rounded-2xl text-center space-y-1">
                  <div className="font-bold text-sm flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0F3D3E]" />
                    <span>Inquiry Sent Successfully!</span>
                  </div>
                  <p className="text-xs">
                    Thank you {name}. Our reception desk at Amulya Hospital will reach out to{' '}
                    {phone} shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                      setNote('');
                    }}
                    className="text-xs font-bold text-[#D95D39] underline pt-1 cursor-pointer"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Your Name *"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 bg-white rounded-full border border-[#0F3D3E]/15 text-[#1A2421] text-xs focus:ring-2 focus:ring-[#0F3D3E] focus:outline-none"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone Number *"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 bg-white rounded-full border border-[#0F3D3E]/15 text-[#1A2421] text-xs tabular-nums focus:ring-2 focus:ring-[#0F3D3E] focus:outline-none"
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Your inquiry (e.g., doctor availability, outstation same-day scan, Aarogyasri info)..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full px-4 py-3 bg-white rounded-2xl border border-[#0F3D3E]/15 text-[#1A2421] text-xs focus:ring-2 focus:ring-[#0F3D3E] focus:outline-none resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-[#0F3D3E] hover:bg-[#0A2B2C] text-white font-bold py-3.5 rounded-full text-xs transition-all shadow-md cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Hospital Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
