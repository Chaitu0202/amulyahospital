import React, { useState } from 'react';
import {
  PhoneCall,
  MapPin,
  Menu,
  X,
  Languages,
  MessageCircle,
  CalendarCheck,
} from 'lucide-react';
import {
  HOSPITAL_INFO,
  Language,
  MediaAssetKey,
  UI_TRANSLATIONS,
  resolveMediaUrl,
} from '../data/hospitalData';
import { HospitalLogo } from './HospitalLogo';

interface NavbarProps {
  language: Language;
  onToggleLanguage: (lang: Language) => void;
  onOpenBooking: () => void;
  mediaOverrides: Partial<Record<MediaAssetKey, string>>;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  onToggleLanguage,
  onOpenBooking,
  mediaOverrides,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = UI_TRANSLATIONS[language];

  const navLinks = [
    { href: '#symptom-triage', label: t.navCareFinder },
    { href: '#specialties', label: t.navSpecialties },
    { href: '#doctors', label: t.navDoctors },
    { href: '#facilities', label: t.navFacilities },
    { href: '#outstation', label: t.navOutstation },
    { href: '#contact', label: t.navContact },
  ];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300 shadow-sm">
      {/* Top Utility Bar — Single-row on all viewports */}
      <div className="bg-[#0F3D3E] text-white/90 text-[11px] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <a
              href={HOSPITAL_INFO.landlineHref}
              className="flex items-center gap-1.5 text-amber-200 font-bold hover:text-white transition-colors tabular-nums whitespace-nowrap shrink-0"
            >
              <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DC2626] opacity-85" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#DC2626]" />
              </span>
              <span className="sm:hidden">24/7 Trauma: {HOSPITAL_INFO.landline}</span>
              <span className="hidden sm:inline">
                {t.emergencyTopLabel}: {HOSPITAL_INFO.landline}
              </span>
            </a>

            <a
              href={HOSPITAL_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:flex items-center gap-1 text-white/80 hover:text-white text-[11px] truncate"
            >
              <MapPin className="w-3 h-3 text-[#F59E85] shrink-0" />
              <span className="truncate">{HOSPITAL_INFO.addressShort}</span>
            </a>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <a
              href={`https://wa.me/${HOSPITAL_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 text-emerald-300 hover:text-white font-semibold tabular-nums whitespace-nowrap"
            >
              <MessageCircle className="w-3 h-3 shrink-0" />
              <span>WhatsApp: {HOSPITAL_INFO.whatsappDisplay}</span>
            </a>

            <span className="hidden xl:inline text-white/35">|</span>
            <span className="hidden xl:inline text-white/85 font-medium whitespace-nowrap">
              Cashless &amp; Aarogyasri
            </span>

            {/* English / Telugu Language Switch */}
            <div
              className="inline-flex items-center rounded-full bg-white/15 p-0.5 shrink-0"
              role="group"
              aria-label="Language switch"
            >
              <button
                type="button"
                onClick={() => onToggleLanguage('en')}
                className={`px-2 py-0.5 text-[10px] font-bold rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  language === 'en' ? 'bg-white text-[#0F3D3E]' : 'text-white/85 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onToggleLanguage('te')}
                className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  language === 'te' ? 'bg-white text-[#0F3D3E]' : 'text-white/85 hover:text-white'
                }`}
              >
                <Languages className="w-2.5 h-2.5 hidden sm:inline" />
                <span>తెలుగు</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Glassmorphic Navigation Row */}
      <div className="bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#0F3D3E]/12">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="flex items-center shrink-0 transition-transform hover:scale-[1.01]"
            aria-label="Amulya Hospital Home"
          >
            <HospitalLogo
              src={resolveMediaUrl('logo', mediaOverrides)}
              className="h-9 sm:h-11 w-auto object-contain"
            />
          </a>

          <nav
            className="hidden lg:flex items-center gap-1 xl:gap-2 text-[13px] font-semibold text-[#1A2421]"
            aria-label="Primary navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-2.5 xl:px-3 py-2 rounded-lg hover:bg-[#EBF3F0] hover:text-[#0F3D3E] transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenBooking}
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#D95D39] hover:bg-[#C24E2B] text-white text-xs xl:text-sm font-bold px-4 py-2.5 rounded-full shadow-sm transition-all hover:scale-[1.02] cursor-pointer whitespace-nowrap shrink-0"
            >
              <CalendarCheck className="w-4 h-4 shrink-0" />
              <span>{t.bookOpCta}</span>
            </button>

            <button
              type="button"
              onClick={onOpenBooking}
              className="sm:hidden bg-[#D95D39] hover:bg-[#C24E2B] text-white text-[11px] font-bold px-3 py-1.5 rounded-full shadow-xs cursor-pointer whitespace-nowrap shrink-0"
            >
              Book OPD
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 text-[#0F3D3E] hover:bg-[#EBF3F0] rounded-lg focus:outline-none cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white text-[#1A2421] border-t border-[#0F3D3E]/12 px-4 pt-3 pb-5 space-y-3 shadow-xl">
          <div className="grid grid-cols-1 gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 text-sm font-semibold text-[#1A2421] hover:bg-[#EBF3F0] hover:text-[#0F3D3E] rounded-xl transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#testimonials"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 text-sm font-semibold text-[#1A2421] hover:bg-[#EBF3F0] hover:text-[#0F3D3E] rounded-xl transition-colors"
            >
              {t.navStories}
            </a>
          </div>
          <div className="pt-3 border-t border-[#0F3D3E]/12 grid grid-cols-2 gap-2 text-xs">
            <a
              href={HOSPITAL_INFO.landlineHref}
              className="flex items-center justify-center gap-1.5 bg-[#FAF9F6] hover:bg-[#EBF3F0] text-[#0F3D3E] p-2.5 rounded-xl font-semibold border border-[#0F3D3E]/15"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#DC2626]" />
              <span>Call Reception</span>
            </a>
            <a
              href={`https://wa.me/${HOSPITAL_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 bg-[#EBF3F0] text-[#0F3D3E] border border-[#0F3D3E]/20 p-2.5 rounded-xl font-semibold"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
