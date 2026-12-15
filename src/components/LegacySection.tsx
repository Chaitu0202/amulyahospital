import React from 'react';
import { ShieldCheck, Clock, Building2 } from 'lucide-react';
import { HOSPITAL_INFO, Language, UI_TRANSLATIONS } from '../data/hospitalData';

interface LegacySectionProps {
  language: Language;
}

export const LegacySection: React.FC<LegacySectionProps> = ({ language }) => {
  const t = UI_TRANSLATIONS[language];

  return (
    <section id="legacy" className="py-14 sm:py-20 border-t clinical-divider bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#D95D39] mb-2">{t.legacyKicker}</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A2421] leading-tight mb-5">
              {t.legacyTitle}
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#52605C] mb-5">
              Founded by Senior Orthopedician{' '}
              <strong className="font-semibold text-[#1A2421]">Dr. I. C. Chenchaiah</strong>, Amulya
              Hospital has served Eluru and neighboring towns with ethical surgical judgment,
              transparent clinical communication, and round-the-clock trauma care for nearly three
              decades.
            </p>
            <p className="text-[16px] leading-[1.7] text-[#52605C]">
              With super-specialty leadership in Urology &amp; Andrology by{' '}
              <strong className="font-semibold text-[#1A2421]">Dr. Sree Harsha Nutalapati</strong>{' '}
              and Women’s Health, Maternity &amp; Fertility by{' '}
              <strong className="font-semibold text-[#1A2421]">Dr. Amulya Irigineni</strong>,
              families receive coordinated multi-department care without leaving Eluru.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-[#FAF9F6] clinical-border">
              <Building2 className="w-5 h-5 text-[#0F3D3E] mb-3" />
              <h3 className="font-serif text-lg font-semibold text-[#1A2421] mb-1.5">
                Laser &amp; Laparoscopic OT
              </h3>
              <p className="text-sm leading-relaxed text-[#52605C]">
                Equipped for minimally invasive kidney stone surgery, arthroscopy, joint
                replacement, and laparoscopic gynecological procedures.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF9F6] clinical-border">
              <ShieldCheck className="w-5 h-5 text-[#0F3D3E] mb-3" />
              <h3 className="font-serif text-lg font-semibold text-[#1A2421] mb-1.5">
                Cashless &amp; Aarogyasri Desk
              </h3>
              <p className="text-sm leading-relaxed text-[#52605C]">
                Dedicated support for eligible cashless insurance policies, Aarogyasri, and EHS
                beneficiaries with clear pre-admission verification.
              </p>
            </div>

            <div className="sm:col-span-2 p-6 rounded-2xl bg-[#EBF3F0] clinical-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0F3D3E] mb-1">
                  <Clock className="w-4 h-4" />
                  <span>24/7 Emergency &amp; Trauma Care</span>
                </div>
                <p className="text-sm text-[#1A2421] font-medium">
                  {HOSPITAL_INFO.addressFull}
                </p>
              </div>
              <a
                href={HOSPITAL_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-white text-[#0F3D3E] text-sm font-semibold clinical-border hover:bg-[#0F3D3E] hover:text-white transition-colors whitespace-nowrap shrink-0 text-center"
              >
                Directions in Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
