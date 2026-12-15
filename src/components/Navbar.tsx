import React, { useState } from 'react';
import { PhoneCall, MapPin, ShieldCheck, Menu, X, Languages } from 'lucide-react';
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
    { href: '#legacy', label: t.navAbout },
    { href: '#specialties', label: t.navSpecialties },
    { href: '#doctors', label: t.navDoctors },
    { href: '#outstation', label: t.navOutstation },
    { href: '#stories', label: t.navStories },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <div className="sticky top-0 z-40">
      {/* Top Utility & 24/7 Emergency Bar */}
      <div className="bg-[#0F3D3E] text-white text-xs border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-1.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-4 min-w-0">
            <a
              href={HOSPITAL_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors truncate"
            >
              <MapPin className="w-3.5 h-3.5 text-[#D95D39] shrink-0" />
              <span className="truncate">{HOSPITAL_INFO.addressShort}</span>
            </a>
            <span className="hidden lg:inline text-white/30" aria-hidden="true">
              |
            </span>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-white/90 whitespace-nowrap">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
              <span>{t.utilityInsurance}</span>
            </span>
          </div>

          <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-3 sm:gap-5">
            <a
              href={HOSPITAL_INFO.landlineHref}
              className="inline-flex items-center gap-2 font-medium text-white hover:text-amber-100 transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DC2626] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#DC2626]" />
              </span>
              <PhoneCall className="w-3.5 h-3.5 text-[#FCA5A5] shrink-0" />
              <span>
                <span className="hidden sm:inline">{t.emergencyPrefix}: </span>
                <strong className="font-semibold">{HOSPITAL_INFO.landline}</strong>
              </span>
            </a>

            {/* English / Telugu Toggle */}
            <div
              className="inline-flex items-center rounded-md bg-white/10 p-0.5 shrink-0"
              role="group"
              aria-label="Language switch"
            >
              <button
                type="button"
                onClick={() => onToggleLanguage('en')}
                className={`px-2 py-0.5 text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  language === 'en'
                    ? 'bg-white text-[#0F3D3E]'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onToggleLanguage('te')}
                className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  language === 'te'
                    ? 'bg-white text-[#0F3D3E]'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                <Languages className="w-3 h-3 hidden sm:inline" />
                <span>తెలుగు</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Glassmorphic Navbar */}
      <header className="bg-[#FAF9F6]/92 backdrop-blur-md border-b border-[#0F3D3E]/12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
          <a
            href="#top"
            className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-[#0F3D3E] rounded-md"
            aria-label="Amulya Hospital Home"
          >
            <HospitalLogo
              src={resolveMediaUrl('logo', mediaOverrides)}
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </a>

          <nav
            className="hidden lg:flex items-center gap-6 text-[14px] font-medium text-[#1A2421]"
            aria-label="Primary Navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-[#0F3D3E] transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#D95D39] hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenBooking}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#D95D39] hover:bg-[#C24E2B] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D39]"
            >
              {t.bookOpCta}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#0F3D3E]/15 text-[#0F3D3E] bg-white hover:bg-[#EBF3F0] transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FAF9F6] border-t border-[#0F3D3E]/12 px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="block px-3 py-2.5 rounded-lg text-[15px] font-medium text-[#1A2421] hover:bg-[#EBF3F0] hover:text-[#0F3D3E] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-[#0F3D3E]/10 flex items-center justify-between gap-3">
              <span className="text-xs text-[#52605C]">{t.utilityInsurance}</span>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="px-4 py-2 text-sm font-semibold text-white bg-[#D95D39] rounded-xl whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.bookOpCta}
              </button>
            </div>
          </div>
        )}
      </header>
    </div>
  );
};
