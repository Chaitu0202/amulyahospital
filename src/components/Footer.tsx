import React from 'react';
import {
  CalendarCheck,
  Clock,
  Image as ImageIcon,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
} from 'lucide-react';
import {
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
      <footer className="bg-[#0F3D3E] text-white pt-14 pb-24 lg:pb-12 border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            {/* Brand & Address */}
            <div className="lg:col-span-4 space-y-4">
              <div className="inline-block bg-white rounded-xl px-3.5 py-2">
                <HospitalLogo
                  src={resolveMediaUrl('logo', mediaOverrides)}
                  className="h-9 w-auto object-contain"
                />
              </div>
              <p className="text-sm text-white/80 leading-relaxed">
                Premier multispeciality healthcare center in Eluru delivering specialized care in
                Orthopedics &amp; Trauma, Urology &amp; Andrology, and Gynecology, Maternity &amp;
                Fertility.
              </p>
              <div className="flex items-start gap-2.5 text-sm text-white/90">
                <MapPin className="w-4 h-4 text-[#F59E85] shrink-0 mt-1" />
                <span>{HOSPITAL_INFO.addressFull}</span>
              </div>
            </div>

            {/* OP Timings & Contacts */}
            <div className="lg:col-span-4 space-y-3.5 text-sm">
              <h3 className="font-serif text-lg font-semibold text-white">
                OP Timings &amp; Helplines
              </h3>
              <div className="flex items-start gap-2.5 text-white/85 tabular-nums">
                <Clock className="w-4 h-4 text-[#F59E85] shrink-0 mt-0.5" />
                <div>
                  <p>{HOSPITAL_INFO.opTimings}</p>
                  <p className="text-white/70 text-xs mt-0.5">{HOSPITAL_INFO.afternoonBreak}</p>
                  <p className="text-emerald-300 font-medium text-xs mt-1">
                    {HOSPITAL_INFO.emergencyNote}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 tabular-nums">
                <PhoneCall className="w-4 h-4 text-[#F59E85] shrink-0" />
                <a
                  href={HOSPITAL_INFO.landlineHref}
                  className="text-white hover:underline font-medium"
                >
                  Landline / 24x7 Trauma: {HOSPITAL_INFO.landline}
                </a>
              </div>

              <div className="flex items-center gap-2.5 tabular-nums">
                <MessageCircle className="w-4 h-4 text-emerald-300 shrink-0" />
                <a
                  href={`https://wa.me/${HOSPITAL_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:underline font-medium"
                >
                  WhatsApp Booking: {HOSPITAL_INFO.whatsappDisplay}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#F59E85] shrink-0 mt-0.5" />
                <div className="text-white/85">
                  <a
                    href={`mailto:${HOSPITAL_INFO.emailPrimary}`}
                    className="block hover:text-white"
                  >
                    {HOSPITAL_INFO.emailPrimary}
                  </a>
                  <a
                    href={`mailto:${HOSPITAL_INFO.emailSecondary}`}
                    className="block text-xs text-white/70 hover:text-white mt-0.5"
                  >
                    {HOSPITAL_INFO.emailSecondary}
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Links & Location Card */}
            <div className="lg:col-span-4 space-y-4">
              <h3 className="font-serif text-lg font-semibold text-white">
                Quick Links &amp; Directions
              </h3>
              <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-white/80">
                <a href="#legacy" className="hover:text-white">
                  About Legacy
                </a>
                <a href="#specialties" className="hover:text-white">
                  Centers of Excellence
                </a>
                <a href="#doctors" className="hover:text-white">
                  Our Doctors
                </a>
                <a href="#outstation" className="hover:text-white">
                  Outstation Care
                </a>
                <a href="#stories" className="hover:text-white">
                  Patient Stories
                </a>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="text-left text-[#F59E85] hover:text-white font-medium cursor-pointer"
                >
                  Book OP Slot
                </button>
              </div>

              <a
                href={HOSPITAL_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 transition-colors"
              >
                <p className="text-xs font-semibold text-[#F59E85]">Open in Google Maps</p>
                <p className="text-sm font-medium text-white mt-0.5">
                  Amulya Hospital · Rama Mahal Centre, Eluru
                </p>
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
            <p>© {new Date().getFullYear()} Amulya Hospital, Eluru. All rights reserved.</p>
            <button
              type="button"
              onClick={onOpenMediaManager}
              className="inline-flex items-center gap-1.5 text-white/75 hover:text-white transition-colors cursor-pointer"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Manage Media URLs</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile-Only Sticky Bottom Action Bar (compact to respect <=15% mobile sticky cap) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#0F3D3E]/15 px-3 py-2 grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={onOpenBooking}
          className="py-2 px-2 rounded-xl bg-[#D95D39] text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
        >
          <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
          <span>Book OP</span>
        </button>

        <a
          href={`https://wa.me/${HOSPITAL_INFO.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2 px-2 rounded-xl bg-[#0F3D3E] text-white text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <MessageCircle className="w-3.5 h-3.5 shrink-0" />
          <span>WhatsApp</span>
        </a>

        <a
          href={HOSPITAL_INFO.landlineHref}
          className="py-2 px-2 rounded-xl bg-[#DC2626] text-white text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <PhoneCall className="w-3.5 h-3.5 shrink-0" />
          <span>Emergency</span>
        </a>
      </div>
    </>
  );
};
