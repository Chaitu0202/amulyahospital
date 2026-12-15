import React, { useState } from 'react';
import {
  Search,
  Stethoscope,
  Clock,
  ArrowRight,
  PhoneCall,
  Sparkles,
} from 'lucide-react';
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
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = SYMPTOM_TRIAGE.filter((item) => {
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    return (
      item.pillLabel.toLowerCase().includes(q) ||
      item.tags.some((tag) => tag.toLowerCase().includes(q)) ||
      item.conditions.some((c) => c.toLowerCase().includes(q))
    );
  });

  const activeTriage =
    SYMPTOM_TRIAGE.find((item) => item.id === selectedId) || SYMPTOM_TRIAGE[0];
  const matchedDoctor =
    DOCTORS.find((doc) => doc.id === activeTriage.doctorId) || DOCTORS[0];

  return (
    <section
      id="symptom-triage"
      className="py-14 sm:py-20 bg-white border-y border-[#0F3D3E]/12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBF3F0] text-[#0F3D3E] text-xs font-bold uppercase tracking-wider mb-3">
            <Stethoscope className="w-4 h-4 text-[#D95D39]" />
            <span>{t.careFinderBadge}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1A2421] font-heading">
            {t.careFinderTitle}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#52605C]">{t.careFinderSubtitle}</p>

          <div className="mt-6 relative max-w-md mx-auto">
            <Search className="w-5 h-5 text-[#52605C] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search symptoms (e.g., kidney stone, PCOS, knee pain)..."
              className="w-full pl-11 pr-4 py-3 rounded-full bg-[#FAF9F6] border border-[#0F3D3E]/18 text-sm text-[#1A2421] focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left 6 Columns: Clickable Symptom Cards */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#52605C] px-1">
              Select Primary Symptom or Health Concern
            </div>

            <div className="space-y-2.5 flex-1 flex flex-col justify-between">
              {filteredItems.length === 0 ? (
                <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-[#0F3D3E]/12 text-sm text-[#52605C]">
                  No matching symptom found. Please clear search or call our 24/7 helpline at{' '}
                  <strong className="text-[#0F3D3E]">{HOSPITAL_INFO.landline}</strong>.
                </div>
              ) : (
                filteredItems.map((item) => {
                  const isSelected = item.id === activeTriage.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex-1 flex flex-col justify-center ${
                        isSelected
                          ? 'bg-[#0F3D3E] text-white border-[#0F3D3E] shadow-md'
                          : 'bg-[#FAF9F6] text-[#1A2421] border-[#0F3D3E]/12 hover:bg-[#EBF3F0]'
                      }`}
                    >
                      <div className="font-bold text-sm sm:text-base flex items-center justify-between gap-2">
                        <span>{language === 'te' ? item.pillLabelTe : item.pillLabel}</span>
                        <ArrowRight
                          className={`w-4 h-4 shrink-0 ${
                            isSelected ? 'text-[#F59E85]' : 'text-[#52605C]'
                          }`}
                        />
                      </div>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                              isSelected
                                ? 'bg-white/15 text-white'
                                : 'bg-white text-[#52605C] border border-[#0F3D3E]/10'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Right 6 Columns: Recommended Department + Doctor Profile Card */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-5 sm:p-7 border border-[#0F3D3E]/15 shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 pb-4 mb-5 border-b border-[#0F3D3E]/12">
                <div className="text-xs font-bold uppercase tracking-wider text-[#D95D39] flex items-center gap-1.5 shrink-0">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Recommended Department</span>
                </div>
                <span className="text-xs font-semibold text-[#0F3D3E]">
                  {activeTriage.urgencyNote}
                </span>
              </div>

              <div className="bg-[#FAF9F6] rounded-2xl p-4 sm:p-5 border border-[#0F3D3E]/12 mb-5 flex flex-col sm:flex-row items-center sm:items-start gap-4">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-[#0F3D3E]/20 shadow-sm shrink-0 bg-[#EBF3F0]">
                  <ResilientImage
                    src={resolveMediaUrl(matchedDoctor.imageKey, mediaOverrides)}
                    fallbackSrc={resolveMediaUrl(matchedDoctor.fallbackImageKey, mediaOverrides)}
                    alt={matchedDoctor.name}
                    className="w-full h-full object-cover object-top"
                    fallbackTitle={matchedDoctor.name}
                  />
                </div>
                <div className="space-y-1.5 text-center sm:text-left flex-1 min-w-0">
                  <div className="text-xs font-bold text-[#D95D39] uppercase tracking-wide">
                    {matchedDoctor.role}
                  </div>
                  <h3 className="text-lg font-bold text-[#1A2421] font-heading">
                    {language === 'te' ? matchedDoctor.nameTe : matchedDoctor.name}
                  </h3>
                  <div className="text-xs font-semibold text-[#0F3D3E] leading-snug">
                    {matchedDoctor.qualifications}
                  </div>
                  <div className="pt-1 flex items-center justify-center sm:justify-start gap-1.5 text-xs text-[#52605C] tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-[#0F3D3E] shrink-0" />
                    <span>{matchedDoctor.opHours}</span>
                  </div>
                </div>
              </div>

              <div className="mb-5 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#52605C]">
                  Key Treatments &amp; Recommended Diagnostics:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeTriage.conditions.map((cond) => (
                    <div
                      key={cond}
                      className="flex items-start gap-2 text-xs text-[#1A2421] bg-[#FAF9F6] p-2.5 rounded-xl border border-[#0F3D3E]/10"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D95D39] shrink-0 mt-1.5" />
                      <span>{cond}</span>
                    </div>
                  ))}
                </div>
                <div className="text-xs text-[#52605C] pt-1">
                  <strong className="text-[#0F3D3E]">Suggested Tests:</strong>{' '}
                  {activeTriage.recommendedTests.join(' · ')}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={() => onConsultDoctor(activeTriage.departmentId, matchedDoctor.id)}
                className="flex-1 bg-[#D95D39] hover:bg-[#C24E2B] text-white font-bold py-3.5 px-5 rounded-full text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer whitespace-nowrap"
              >
                <span>{activeTriage.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              {activeTriage.departmentId === 'trauma' && (
                <a
                  href={HOSPITAL_INFO.landlineHref}
                  className="bg-[#DC2626] hover:bg-red-700 text-white font-bold py-3.5 px-5 rounded-full text-sm flex items-center justify-center gap-2 shadow-md tabular-nums whitespace-nowrap"
                >
                  <PhoneCall className="w-4 h-4 shrink-0" />
                  <span>{HOSPITAL_INFO.landline}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
