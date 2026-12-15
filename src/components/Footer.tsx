import React from 'react';
import {
  Activity,
  CalendarCheck,
  Image as ImageIcon,
  MessageCircle,
  PhoneCall,
} from 'lucide-react';
import {
  DEPARTMENTS,
  DOCTORS,
  HOSPITAL_INFO,
  MediaAssetKey,
  resolveMediaUrl,
} from '../data/hospitalData';
import { HospitalLogo } from './HospitalLogo';

interface FooterProps {
  mediaOverrides: Partial<Record<MediaAssetKey, string>>;
  onOpenBooking: () => void;
  onOpenMediaManager: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  mediaOverrides,
  onOpenBooking,
  onOpenMediaManager,
}) => {
  return (
    <>
      <footer className="bg-[#0A2B2C] text-white/75 text-xs border-t border-white/10 pb-16 lg:pb-0">
        {/* Exact 4S Crimson 24/7 Emergency Strip */}
        <div className="bg-[#DC2626] border-b border-red-500 py-4 px-4">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white text-[#DC2626] flex items-center justify-center shrink-0 shadow-md">
                <Activity className="w-5 h-5 animate-pulse" />
              </div>
              <div className="text-white">
                <p className="font-bold text-sm font-heading">
                  24/7 Trauma, Surgical &amp; Maternity Emergency Bay
                </p>
                <p className="text-xs text-white/90">
                  {HOSPITAL_INFO.opTimings} ({HOSPITAL_INFO.afternoonBreak}) · Emergency Open 24/7
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={HOSPITAL_INFO.landlineHref}
                className="px-4 py-2.5 rounded-full bg-white text-[#DC2626] font-bold text-xs shadow-sm hover:bg-red-50 transition-colors tabular-nums"
              >
                Call {HOSPITAL_INFO.landline}
              </a>
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-4 py-2.5 rounded-full bg-[#0F3D3E] text-white font-bold text-xs shadow-sm hover:bg-[#0A2B2C] transition-colors cursor-pointer"
              >
                Book OPD Online
              </button>
            </div>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="inline-block bg-white rounded-xl px-3 py-1.5">
              <HospitalLogo
                src={resolveMediaUrl('logo', mediaOverrides)}
                className="h-9 w-auto object-contain"
              />
            </div>
            <p className="leading-relaxed text-white/80">
              {HOSPITAL_INFO.addressFull}
            </p>
            <p className="text-amber-200 font-semibold">
              Official Portal: amulyahospitals.com
            </p>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-white font-bold text-sm font-heading">Medical Specialties</h4>
            <ul className="space-y-1.5">
              {DEPARTMENTS.map((d) => (
                <li key={d.id}>
                  <a href="#specialties" className="hover:text-white transition-colors">
                    {d.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#outstation" className="hover:text-white transition-colors">
                  Outstation Fast-Track Care
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-white font-bold text-sm font-heading">Esteemed Specialists</h4>
            <ul className="space-y-1.5">
              {DOCTORS.map((doc) => (
                <li key={doc.id}>
                  <a href="#doctors" className="hover:text-white transition-colors">
                    {doc.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-white font-bold text-sm font-heading">Contact Desk</h4>
            <ul className="space-y-1.5 tabular-nums">
              <li>
                24/7 Emergency:{' '}
                <a href={HOSPITAL_INFO.landlineHref} className="text-white font-bold hover:underline">
                  {HOSPITAL_INFO.landline}
                </a>
              </li>
              <li>
                WhatsApp Desk:{' '}
                <a
                  href={`https://wa.me/${HOSPITAL_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-300 font-bold hover:underline"
                >
                  {HOSPITAL_INFO.whatsappDisplay}
                </a>
              </li>
              <li>Email: {HOSPITAL_INFO.emailPrimary}</li>
              <li>Secondary: {HOSPITAL_INFO.emailSecondary}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p>© {new Date().getFullYear()} Amulya Hospital, Eluru. All rights reserved.</p>
            <button
              type="button"
              onClick={onOpenMediaManager}
              className="inline-flex items-center gap-1.5 text-white/75 hover:text-white cursor-pointer"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Manage Media URLs</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Action Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#0F3D3E]/15 px-3 py-2 grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={onOpenBooking}
          className="py-2 px-2 rounded-full bg-[#D95D39] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
        >
          <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
          <span>Book OP</span>
        </button>

        <a
          href={`https://wa.me/${HOSPITAL_INFO.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2 px-2 rounded-full bg-[#0F3D3E] text-white text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <MessageCircle className="w-3.5 h-3.5 shrink-0" />
          <span>WhatsApp</span>
        </a>

        <a
          href={HOSPITAL_INFO.landlineHref}
          className="py-2 px-2 rounded-full bg-[#DC2626] text-white text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <PhoneCall className="w-3.5 h-3.5 shrink-0" />
          <span>Emergency</span>
        </a>
      </div>
    </>
  );
};
