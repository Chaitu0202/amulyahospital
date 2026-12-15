import React from 'react';
import { Activity, Building2, CheckCircle2, ShieldAlert } from 'lucide-react';
import {
  HOSPITAL_FACILITIES,
  HOSPITAL_INFO,
  Language,
  MediaAssetKey,
  UI_TRANSLATIONS,
  resolveMediaUrl,
} from '../data/hospitalData';
import { ResilientImage } from './ResilientImage';

interface FacilitiesSectionProps {
  language: Language;
  mediaOverrides: Partial<Record<MediaAssetKey, string>>;
}

export const FacilitiesSection: React.FC<FacilitiesSectionProps> = ({
  language,
  mediaOverrides,
}) => {
  const t = UI_TRANSLATIONS[language];

  return (
    <section id="facilities" className="py-14 sm:py-24 bg-white border-t border-[#0F3D3E]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBF3F0] text-[#0F3D3E] text-xs font-bold uppercase tracking-wider mb-3">
            <Building2 className="w-4 h-4 text-[#D95D39]" />
            <span>{t.facilitiesBadge}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1A2421] font-heading">
            {t.facilitiesTitle}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#52605C]">
            Nearly three decades of ethical surgical heritage founded by Dr. I. C. Chenchaiah —
            equipped with modern laser endourology, laparoscopic theatres, and round-the-clock
            trauma care.
          </p>
        </div>

        {/* 4-Card Infrastructure Grid — consistent aspect ratio & bottom-aligned lists */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {HOSPITAL_FACILITIES.map((fac) => (
            <article
              key={fac.id}
              className="bg-[#FAF9F6] rounded-3xl overflow-hidden border border-[#0F3D3E]/12 shadow-sm hover:shadow-lg transition-all flex flex-col h-full"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#EBF3F0] border-b border-[#0F3D3E]/10 shrink-0">
                <ResilientImage
                  src={resolveMediaUrl(fac.imageKey, mediaOverrides)}
                  alt={fac.title}
                  className="w-full h-full object-cover object-center"
                  fallbackTitle={fac.title}
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#D95D39]">
                    {fac.subtitle}
                  </p>
                  <h3 className="text-lg font-bold text-[#1A2421] font-heading mt-1 leading-snug">
                    {fac.title}
                  </h3>
                  <p className="text-xs text-[#52605C] leading-relaxed mt-2">{fac.description}</p>
                </div>

                <ul className="space-y-1.5 pt-3 border-t border-[#0F3D3E]/10 text-xs text-[#1A2421] mt-auto">
                  {fac.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0F3D3E] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Zero Wait Emergency Triage Protocol Strip */}
        <div className="bg-[#FAF9F6] rounded-3xl p-6 sm:p-8 border border-[#0F3D3E]/15 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#DC2626]">
              <Activity className="w-4 h-4 animate-pulse shrink-0" />
              <span>Zero Wait Emergency Triage Protocol</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black font-heading text-[#1A2421]">
              Immediate Critical Admissions &amp; 24/7 Trauma Care
            </h3>
            <p className="text-xs sm:text-sm text-[#52605C] max-w-2xl">
              Equipped for road traffic accidents, acute fractures, renal colic emergencies, and
              high-risk obstetric admissions at Rama Mahal Centre, Eluru.
            </p>
          </div>

          <a
            href={HOSPITAL_INFO.landlineHref}
            className="shrink-0 inline-flex items-center justify-center gap-2 bg-[#DC2626] hover:bg-red-700 text-white font-bold px-6 py-3.5 rounded-full shadow-lg transition-all text-xs sm:text-sm hover:scale-[1.02] tabular-nums whitespace-nowrap"
          >
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>24/7 Emergency: {HOSPITAL_INFO.landline}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
