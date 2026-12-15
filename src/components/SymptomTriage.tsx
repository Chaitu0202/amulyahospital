import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ClipboardList, PhoneCall } from 'lucide-react';
import {
  DOCTORS,
  DepartmentId,
  HOSPITAL_INFO,
  Language,
  MediaAssetKey,
  SYMPTOM_TRIAGE,
  UI_TRANSLATIONS,
  resolveMediaUrl,
} from '../data/hospitalData';
import { ResilientImage } from './ResilientImage';

interface SymptomTriageProps {
  language: Language;
  mediaOverrides: Partial<Record<MediaAssetKey, string>>;
  onConsultDoctor: (departmentId: DepartmentId, doctorId: string) => void;
}

export const SymptomTriage: React.FC<SymptomTriageProps> = ({
  language,
  mediaOverrides,
  onConsultDoctor,
}) => {
  const t = UI_TRANSLATIONS[language];
  const [selectedId, setSelectedId] = useState<string>(SYMPTOM_TRIAGE[0].id);

  const activeTriage =
    SYMPTOM_TRIAGE.find((item) => item.id === selectedId) || SYMPTOM_TRIAGE[0];
  const matchedDoctor =
    DOCTORS.find((doc) => doc.id === activeTriage.doctorId) || DOCTORS[0];

  return (
    <section className="py-14 sm:py-20 bg-[#FAF9F6] border-t clinical-divider">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-8">
          <p className="text-sm font-medium text-[#D95D39] mb-2">{t.triageKicker}</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A2421] leading-tight mb-3">
            {t.triageTitle}
          </h2>
          <p className="text-[16px] text-[#52605C] leading-relaxed">{t.triageSubtitle}</p>
        </div>

        {/* 4-Pill Interactive Selector */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 p-2 bg-[#EBF3F0] rounded-2xl mb-8"
          role="tablist"
          aria-label="Symptom selector"
        >
          {SYMPTOM_TRIAGE.map((item) => {
            const isActive = item.id === activeTriage.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(item.id)}
                className={`px-4 py-3 rounded-xl text-sm font-semibold text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0F3D3E] text-white shadow-xs'
                    : 'bg-transparent text-[#1A2421] hover:bg-white/70'
                }`}
              >
                {language === 'te' ? item.pillLabelTe : item.pillLabel}
              </button>
            );
          })}
        </div>

        {/* Dynamic Guidance Panel */}
        <div className="bg-white rounded-2xl clinical-border p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#0F3D3E] mb-1">
                {activeTriage.urgencyNote}
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#1A2421]">
                {language === 'te' ? activeTriage.pillLabelTe : activeTriage.pillLabel}
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t clinical-divider">
              <div>
                <h4 className="text-xs font-semibold text-[#52605C] uppercase tracking-wider mb-3">
                  Common Conditions Treated
                </h4>
                <ul className="space-y-2.5">
                  {activeTriage.conditions.map((cond) => (
                    <li
                      key={cond}
                      className="flex items-start gap-2.5 text-sm text-[#1A2421] leading-snug"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-0.5" />
                      <span>{cond}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#52605C] uppercase tracking-wider mb-3">
                  Recommended Evaluation
                </h4>
                <ul className="space-y-2.5">
                  {activeTriage.recommendedTests.map((test) => (
                    <li
                      key={test}
                      className="flex items-start gap-2.5 text-sm text-[#1A2421] leading-snug"
                    >
                      <ClipboardList className="w-4 h-4 text-[#D95D39] shrink-0 mt-0.5" />
                      <span>{test}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Matching Amulya Doctor Card */}
          <div className="lg:col-span-5 bg-[#FAF9F6] rounded-2xl clinical-border p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="w-20 h-24 rounded-xl overflow-hidden clinical-border bg-[#EBF3F0] shrink-0">
                <ResilientImage
                  src={resolveMediaUrl(matchedDoctor.imageKey, mediaOverrides)}
                  fallbackSrc={resolveMediaUrl(matchedDoctor.fallbackImageKey, mediaOverrides)}
                  alt={matchedDoctor.name}
                  className="w-full h-full object-cover object-top"
                  fallbackTitle={matchedDoctor.name}
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#D95D39]">Recommended Specialist</p>
                <h4 className="font-serif text-xl font-semibold text-[#1A2421] mt-0.5">
                  {language === 'te' ? matchedDoctor.nameTe : matchedDoctor.name}
                </h4>
                <p className="text-xs text-[#52605C] mt-1 leading-snug">
                  {matchedDoctor.role} · {matchedDoctor.qualifications}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => onConsultDoctor(activeTriage.departmentId, matchedDoctor.id)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D95D39] hover:bg-[#C24E2B] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>{activeTriage.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {activeTriage.departmentId === 'trauma' && (
                <a
                  href={HOSPITAL_INFO.landlineHref}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-[#DC2626] hover:bg-red-700 text-white text-sm font-semibold transition-colors tabular-nums"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call Now</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
