import React, { useEffect, useState } from 'react';
import { CalendarCheck, PhoneCall, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  DepartmentId,
  HOSPITAL_INFO,
  Language,
  MediaAssetKey,
  UI_TRANSLATIONS,
  resolveMediaUrl,
} from '../data/hospitalData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  language: Language;
  mediaOverrides: Partial<Record<MediaAssetKey, string>>;
  onOpenBooking: (deptId?: DepartmentId, docId?: string) => void;
}

const HERO_DIRECTORY_ITEMS: {
  label: string;
  deptId: DepartmentId;
  docId: string;
}[] = [
  { label: 'Orthopedics & 24/7 Trauma', deptId: 'orthopedics', docId: 'chenchaiah' },
  { label: 'Laser Kidney Stone Care', deptId: 'urology', docId: 'sree-harsha' },
  { label: 'Prostate & Andrology', deptId: 'urology', docId: 'sree-harsha' },
  { label: 'High-Risk Maternity Care', deptId: 'gynecology', docId: 'amulya' },
  { label: 'PCOS & Fertility (ART)', deptId: 'gynecology', docId: 'amulya' },
  { label: 'Laparoscopic Gynec OT', deptId: 'gynecology', docId: 'amulya' },
  { label: 'Joint Replacement Surgery', deptId: 'orthopedics', docId: 'chenchaiah' },
  { label: '24/7 Accident & Fracture Care', deptId: 'trauma', docId: 'chenchaiah' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  language,
  mediaOverrides,
  onOpenBooking,
}) => {
  const t = UI_TRANSLATIONS[language];
  const [activeSlide, setActiveSlide] = useState(0);
  const bannerKeys: MediaAssetKey[] = ['heroBanner1', 'heroBanner2', 'heroBanner3'];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % bannerKeys.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white text-[#1A2421] border-b border-[#0F3D3E]/12"
    >
      <div className="relative min-h-[540px] lg:min-h-[600px] flex items-center">
        {/* Background Hospital Photo + Measured Scrim */}
        <div className="absolute inset-0 z-0">
          <ResilientImage
            src={resolveMediaUrl(bannerKeys[activeSlide], mediaOverrides)}
            alt="Amulya Hospital Eluru Facility"
            className="w-full h-full object-cover object-center lg:object-left transition-opacity duration-500"
            fallbackTitle="Amulya Hospital, Eluru"
          />
          <div className="absolute inset-0 bg-[#FAF9F6]/90 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#0F3D3E]/15 lg:via-[#FAF9F6]/85 lg:to-[#FAF9F6]" />
        </div>

        {/* Slide Switcher Controls */}
        <div className="hidden xl:flex flex-col gap-2 absolute left-4 top-1/2 -translate-y-1/2 z-20">
          <button
            type="button"
            onClick={() =>
              setActiveSlide((prev) => (prev - 1 + bannerKeys.length) % bannerKeys.length)
            }
            className="w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#0F3D3E] shadow-md flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Previous hero banner"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setActiveSlide((prev) => (prev + 1) % bannerKeys.length)}
            className="w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#0F3D3E] shadow-md flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Next hero banner"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* 12-Column Responsive Grid */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12 z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
            {/* Left Framed Photo Window on mobile/tablet OR open visual breather on desktop */}
            <div className="lg:col-span-4 flex flex-col justify-end">
              <div className="lg:hidden rounded-2xl overflow-hidden border border-[#0F3D3E]/15 shadow-sm h-48 sm:h-60 bg-[#EBF3F0]">
                <ResilientImage
                  src={resolveMediaUrl(bannerKeys[activeSlide], mediaOverrides)}
                  alt="Amulya Hospital Eluru"
                  className="w-full h-full object-cover object-center"
                  fallbackTitle="Amulya Hospital, Eluru"
                />
              </div>
            </div>

            {/* Center Headline, Actions, and Equal-Height 3-Column Trust Mini-Cards */}
            <div className="lg:col-span-5 space-y-5 text-center lg:text-left">
              <div className="space-y-1">
                <p className="text-xl sm:text-2xl lg:text-[30px] font-normal text-[#1A2421] tracking-tight font-heading leading-tight">
                  {t.heroLine1}
                </p>
                <p className="text-xl sm:text-2xl lg:text-[30px] font-normal text-[#1A2421] tracking-tight font-heading leading-tight">
                  {t.heroLine2}
                </p>
                <p className="text-base sm:text-xl font-semibold text-[#52605C] pt-1 leading-snug">
                  {t.heroLine3}
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-black text-[#0F3D3E] font-heading tracking-tight leading-[1.08]">
                  {t.heroHighlight}
                </h1>
              </div>

              <p className="text-sm sm:text-base text-[#52605C] leading-relaxed max-w-xl mx-auto lg:mx-0">
                <strong className="text-[#1A2421] font-bold">Amulya Hospital, Eluru</strong> brings{' '}
                {t.heroSubtitle}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="inline-flex items-center justify-center gap-2 bg-[#D95D39] hover:bg-[#C24E2B] text-white font-bold px-6 py-3.5 rounded-full shadow-md transition-all hover:scale-[1.02] cursor-pointer text-sm whitespace-nowrap"
                >
                  <CalendarCheck className="w-4 h-4 shrink-0" />
                  <span>{t.heroPrimaryCta}</span>
                </button>

                <a
                  href={HOSPITAL_INFO.landlineHref}
                  className="inline-flex items-center justify-center gap-2 bg-[#DC2626] hover:bg-red-700 text-white font-bold px-5 py-3.5 rounded-full shadow-md transition-all hover:scale-[1.02] text-sm tabular-nums whitespace-nowrap"
                >
                  <PhoneCall className="w-4 h-4 shrink-0" />
                  <span>
                    {t.heroEmergencyCta}: {HOSPITAL_INFO.landline}
                  </span>
                </a>
              </div>

              {/* Equal-height 3-Column Trust Mini-Cards */}
              <div className="pt-4 grid grid-cols-3 gap-2.5 text-center text-[11px] sm:text-xs font-bold text-[#52605C] border-t border-[#0F3D3E]/12">
                <div className="p-2.5 sm:p-3 bg-white/95 rounded-xl border border-[#0F3D3E]/12 shadow-2xs flex flex-col items-center justify-center min-h-[64px]">
                  <div className="text-[#0F3D3E] font-black text-sm sm:text-base tabular-nums leading-tight">
                    20+ Years
                  </div>
                  <div className="mt-0.5 leading-tight">Clinical Legacy</div>
                </div>
                <div className="p-2.5 sm:p-3 bg-white/95 rounded-xl border border-[#0F3D3E]/12 shadow-2xs flex flex-col items-center justify-center min-h-[64px]">
                  <div className="text-[#D95D39] font-black text-sm sm:text-base tabular-nums leading-tight">
                    20,000+
                  </div>
                  <div className="mt-0.5 leading-tight">Patients Treated</div>
                </div>
                <div className="p-2.5 sm:p-3 bg-white/95 rounded-xl border border-[#0F3D3E]/12 shadow-2xs flex flex-col items-center justify-center min-h-[64px]">
                  <div className="text-[#0F3D3E] font-black text-sm sm:text-base leading-tight">
                    Cashless
                  </div>
                  <div className="mt-0.5 leading-tight">Aarogyasri &amp; EHS</div>
                </div>
              </div>
            </div>

            {/* Right Column: 24/7 Emergency & Specialty Directory Card */}
            <div className="lg:col-span-3 flex justify-center lg:justify-end">
              <div className="bg-white rounded-2xl p-3.5 w-full max-w-md lg:max-w-sm flex flex-col items-center text-center shadow-lg border border-[#0F3D3E]/15">
                <div className="w-full bg-[#DC2626] text-white font-black text-xs py-2 px-3 rounded-xl flex items-center justify-center gap-2 shadow-sm mb-2.5">
                  <span className="w-2 h-2 rounded-full bg-white animate-ping shrink-0" />
                  <span className="tracking-wider uppercase">24/7 Emergency &amp; OP</span>
                </div>

                <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5 text-[11px] font-bold text-center">
                  {HERO_DIRECTORY_ITEMS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => onOpenBooking(item.deptId, item.docId)}
                      className="w-full bg-[#FAF9F6] text-[#0F3D3E] py-2 px-2.5 rounded-lg hover:bg-[#EBF3F0] hover:text-[#D95D39] cursor-pointer transition-colors border border-[#0F3D3E]/10 truncate"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <a
                  href={HOSPITAL_INFO.landlineHref}
                  className="w-full mt-2.5 bg-[#D95D39] hover:bg-[#C24E2B] text-white font-black py-2.5 rounded-xl text-center text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors tabular-nums"
                >
                  <PhoneCall className="w-3.5 h-3.5 shrink-0" />
                  <span>Call: {HOSPITAL_INFO.landline}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
