import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Baby,
  Bone,
  CheckCircle2,
  ChevronDown,
  Droplets,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  DEPARTMENTS,
  DOCTORS,
  DepartmentHub,
  DepartmentId,
  Language,
  MediaAssetKey,
  UI_TRANSLATIONS,
  resolveMediaUrl,
} from '../data/hospitalData';
import { ResilientImage } from './ResilientImage';

interface CentersOfExcellenceProps {
  language: Language;
  mediaOverrides: Partial<Record<MediaAssetKey, string>>;
  onBookDepartment: (deptId: DepartmentId, docId: string) => void;
}

export const CentersOfExcellence: React.FC<CentersOfExcellenceProps> = ({
  language,
  mediaOverrides,
  onBookDepartment,
}) => {
  const t = UI_TRANSLATIONS[language];
  const [selectedDeptId, setSelectedDeptId] = useState<DepartmentHub['id']>(DEPARTMENTS[0].id);
  const [modalOpen, setModalOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const activeDept = DEPARTMENTS.find((d) => d.id === selectedDeptId) || DEPARTMENTS[0];
  const activeDoctor = DOCTORS.find((d) => d.id === activeDept.leadDoctorId) || DOCTORS[0];

  const getDeptIcon = (id: DepartmentHub['id']) => {
    switch (id) {
      case 'orthopedics':
        return <Bone className="w-5 h-5" />;
      case 'urology':
        return <Droplets className="w-5 h-5" />;
      case 'gynecology':
        return <Baby className="w-5 h-5" />;
      default:
        return <Activity className="w-5 h-5" />;
    }
  };

  return (
    <section id="specialties" className="py-14 sm:py-24 bg-white border-t border-[#0F3D3E]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBF3F0] text-[#0F3D3E] text-xs font-bold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D95D39]" />
              <span>{t.specialtiesBadge}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1A2421] font-heading">
              {t.specialtiesTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#52605C] max-w-2xl">
              {t.specialtiesSubtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onBookDepartment(activeDept.id, activeDoctor.id)}
            className="self-start md:self-auto flex items-center gap-2 text-sm font-bold text-[#0F3D3E] hover:text-white bg-[#EBF3F0] hover:bg-[#0F3D3E] px-5 py-2.5 rounded-full transition-colors border border-[#0F3D3E]/20 cursor-pointer shrink-0 whitespace-nowrap"
          >
            <span>Book Department OPD</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>

        {/* 3 Department Tab Selector Cards — cleanly balanced across mobile, tablet & desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
          {DEPARTMENTS.map((dept) => {
            const isSelected = dept.id === activeDept.id;
            return (
              <button
                key={dept.id}
                type="button"
                onClick={() => setSelectedDeptId(dept.id)}
                className={`p-4 rounded-2xl text-left transition-all duration-200 border flex items-center gap-3.5 cursor-pointer h-full ${
                  isSelected
                    ? 'bg-[#0F3D3E] text-white border-[#0F3D3E] shadow-lg'
                    : 'bg-[#FAF9F6] hover:bg-[#EBF3F0] text-[#1A2421] border-[#0F3D3E]/12'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                    isSelected
                      ? 'bg-white text-[#D95D39] shadow-sm'
                      : 'bg-white text-[#0F3D3E] shadow-xs border border-[#0F3D3E]/10'
                  }`}
                >
                  {getDeptIcon(dept.id)}
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-sm sm:text-base leading-snug">
                    {language === 'te' ? dept.titleTe : dept.title}
                  </div>
                  <div
                    className={`text-xs mt-0.5 line-clamp-1 ${
                      isSelected ? 'text-white/80' : 'text-[#52605C]'
                    }`}
                  >
                    {dept.tagline}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Large Featured Showcase Card */}
        <div className="bg-white text-[#1A2421] rounded-3xl sm:rounded-[32px] overflow-hidden shadow-xl border border-[#0F3D3E]/12">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF3F0] text-[#0F3D3E] text-xs font-bold tracking-wider">
                  <span>Lead Specialist: {activeDoctor.name}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1A2421] font-heading">
                  {language === 'te' ? activeDept.titleTe : activeDept.title}
                </h3>
                <p className="text-[#52605C] text-sm sm:text-base leading-relaxed">
                  {activeDept.summary}
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#D95D39]">
                  Key Procedures &amp; Clinical Offerings:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeDept.procedures.map((proc) => (
                    <div
                      key={proc}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1A2421] bg-[#FAF9F6] p-3 rounded-2xl border border-[#0F3D3E]/10"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-0.5" />
                      <span>{proc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#0F3D3E]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-xs text-[#52605C] leading-relaxed">
                  <strong className="text-[#0F3D3E]">Amulya Clinical Protocol:</strong>{' '}
                  {activeDept.protocolNote}
                </div>

                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenFaqIdx(0);
                      setModalOpen(true);
                    }}
                    className="px-4 py-2.5 rounded-full border border-[#0F3D3E]/20 text-xs font-bold text-[#0F3D3E] hover:bg-[#EBF3F0] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    FAQs &amp; Credentials
                  </button>
                  <button
                    type="button"
                    onClick={() => onBookDepartment(activeDept.id, activeDoctor.id)}
                    className="px-5 py-2.5 rounded-full bg-[#D95D39] hover:bg-[#C24E2B] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shadow-sm"
                  >
                    Consult Specialist
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative h-64 sm:h-80 lg:h-auto bg-[#EBF3F0]">
              <ResilientImage
                src={resolveMediaUrl(activeDept.imageKey, mediaOverrides)}
                fallbackSrc={resolveMediaUrl(activeDept.featureImageKey, mediaOverrides)}
                alt={activeDept.title}
                className="w-full h-full lg:absolute lg:inset-0 object-cover object-center"
                fallbackTitle={activeDept.title}
                fallbackSubtitle={activeDept.tagline}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F3D3E]/85 via-[#0F3D3E]/25 to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6 text-white">
                <p className="text-xs font-semibold text-amber-200 uppercase tracking-wider">
                  {activeDoctor.qualifications}
                </p>
                <p className="text-lg font-bold font-heading mt-0.5">{activeDoctor.name}</p>
                <p className="text-xs text-white/85 mt-1">{activeDoctor.role}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Department Details & FAQ Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F3D3E]/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl border border-[#0F3D3E]/15 max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 sm:p-7 border-b border-[#0F3D3E]/12 flex items-start justify-between gap-4 bg-[#FAF9F6]">
              <div>
                <p className="text-xs font-bold text-[#D95D39] uppercase tracking-wider">
                  Department Overview &amp; FAQs
                </p>
                <h3 className="text-2xl font-extrabold text-[#1A2421] font-heading mt-1">
                  {activeDept.title}
                </h3>
                <p className="text-xs text-[#52605C] mt-1">
                  Lead: {activeDoctor.name} ({activeDoctor.qualifications})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-9 h-9 rounded-full bg-white border border-[#0F3D3E]/15 flex items-center justify-center text-[#1A2421] cursor-pointer shrink-0"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7 space-y-6">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#52605C] mb-2.5">
                  Diagnostic &amp; Surgical Support
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeDept.diagnosticSupport.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-full bg-[#EBF3F0] text-[#0F3D3E] text-xs font-semibold"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#52605C] mb-3">
                  Department FAQs
                </h4>
                <div className="space-y-2.5">
                  {activeDept.faqs.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div
                        key={faq.question}
                        className="rounded-2xl border border-[#0F3D3E]/12 bg-[#FAF9F6] overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                          className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 text-sm font-bold text-[#1A2421] cursor-pointer"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#0F3D3E] shrink-0 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-4 text-xs sm:text-sm text-[#52605C] leading-relaxed">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setModalOpen(false);
                  onBookDepartment(activeDept.id, activeDoctor.id);
                }}
                className="w-full py-3.5 rounded-full bg-[#D95D39] hover:bg-[#C24E2B] text-white font-bold text-sm transition-colors cursor-pointer"
              >
                Book Appointment with {activeDoctor.name}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
