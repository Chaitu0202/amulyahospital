import React from 'react';
import { ArrowRight, Clock, GraduationCap } from 'lucide-react';
import {
  DOCTORS,
  DepartmentId,
  Language,
  MediaAssetKey,
  UI_TRANSLATIONS,
  resolveMediaUrl,
} from '../data/hospitalData';
import { ResilientImage } from './ResilientImage';

interface DoctorsSectionProps {
  language: Language;
  mediaOverrides: Partial<Record<MediaAssetKey, string>>;
  onBookDoctor: (deptId: DepartmentId, docId: string) => void;
}

export const DoctorsSection: React.FC<DoctorsSectionProps> = ({
  language,
  mediaOverrides,
  onBookDoctor,
}) => {
  const t = UI_TRANSLATIONS[language];

  return (
    <section id="doctors" className="py-14 sm:py-20 bg-[#FAF9F6] border-t clinical-divider">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-[#D95D39] mb-2">{t.doctorsKicker}</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A2421] leading-tight">
            {t.doctorsTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DOCTORS.map((doc) => (
            <article
              key={doc.id}
              className="bg-white rounded-2xl clinical-border overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="h-72 sm:h-80 bg-[#EBF3F0] overflow-hidden border-b clinical-divider">
                  <ResilientImage
                    src={resolveMediaUrl(doc.imageKey, mediaOverrides)}
                    fallbackSrc={resolveMediaUrl(doc.fallbackImageKey, mediaOverrides)}
                    alt={`${doc.name} — ${doc.role}`}
                    className="w-full h-full object-cover object-top"
                    fallbackTitle={doc.name}
                    fallbackSubtitle={doc.qualifications}
                  />
                </div>

                <div className="p-6">
                  <p className="text-xs font-semibold text-[#D95D39] mb-1">
                    {doc.experienceNote}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#1A2421]">
                    {language === 'te' ? doc.nameTe : doc.name}
                  </h3>
                  <p className="text-sm font-medium text-[#0F3D3E] mt-1">
                    {language === 'te' ? doc.roleTe : doc.role}
                  </p>

                  <div className="flex items-start gap-2 mt-3 text-xs text-[#52605C]">
                    <GraduationCap className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{doc.qualifications}</span>
                  </div>

                  <p className="text-sm text-[#52605C] leading-relaxed mt-4">{doc.bio}</p>

                  <ul className="mt-4 pt-4 border-t clinical-divider space-y-1.5 text-xs text-[#1A2421]">
                    {doc.focusAreas.map((area) => (
                      <li key={area} className="leading-snug">
                        · {area}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t clinical-divider bg-[#FAF9F6]/60 space-y-3">
                <div className="flex items-center gap-2 text-xs text-[#52605C] tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-[#0F3D3E] shrink-0" />
                  <span>{doc.opHours}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onBookDoctor(doc.departmentId, doc.id)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#0F3D3E] hover:bg-[#0A2B2C] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
