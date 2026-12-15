import React, { useState } from 'react';
import { ArrowRight, ChevronDown, X, Check, Award } from 'lucide-react';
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
  const [activeModalDept, setActiveModalDept] = useState<DepartmentHub | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  const openModal = (dept: DepartmentHub) => {
    setActiveModalDept(dept);
    setOpenFaqIdx(0);
  };

  const modalDoctor = activeModalDept
    ? DOCTORS.find((d) => d.id === activeModalDept.leadDoctorId) || DOCTORS[0]
    : null;

  return (
    <section id="specialties" className="py-14 sm:py-20 bg-white border-t clinical-divider">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-[#D95D39] mb-2">{t.specialtiesKicker}</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A2421] leading-tight">
            {t.specialtiesTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DEPARTMENTS.map((dept) => {
            const leadDoc = DOCTORS.find((d) => d.id === dept.leadDoctorId) || DOCTORS[0];
            return (
              <article
                key={dept.id}
                className="group bg-[#FAF9F6] rounded-2xl clinical-border overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="relative h-52 sm:h-56 overflow-hidden bg-[#EBF3F0]">
                    <ResilientImage
                      src={resolveMediaUrl(dept.imageKey, mediaOverrides)}
                      fallbackSrc={resolveMediaUrl(dept.featureImageKey, mediaOverrides)}
                      alt={dept.title}
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                      fallbackTitle={dept.title}
                      fallbackSubtitle={dept.tagline}
                    />
                  </div>

                  <div className="p-6">
                    <p className="text-xs font-medium text-[#52605C] mb-1.5 tabular-nums">
                      {dept.indexNumber} · {leadDoc.name}
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-[#1A2421] mb-2">
                      {language === 'te' ? dept.titleTe : dept.title}
                    </h3>
                    <p className="text-sm text-[#52605C] leading-relaxed mb-4">
                      {dept.summary}
                    </p>

                    <ul className="space-y-1.5 text-[13px] text-[#1A2421] border-t clinical-divider pt-4">
                      {dept.procedures.slice(0, 4).map((proc) => (
                        <li key={proc} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#0F3D3E] shrink-0 mt-1" />
                          <span>{proc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => openModal(dept)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F3D3E] hover:text-[#D95D39] transition-colors cursor-pointer"
                  >
                    <span>Procedures &amp; FAQs</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onBookDepartment(dept.id, leadDoc.id)}
                    className="px-3.5 py-2 rounded-xl bg-white clinical-border text-xs font-semibold text-[#1A2421] hover:bg-[#0F3D3E] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Book OP
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Department & Doctor Detail Modal with FAQ Accordion */}
      {activeModalDept && modalDoctor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F3D3E]/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dept-modal-title"
          onClick={() => setActiveModalDept(null)}
        >
          <div
            className="bg-white rounded-2xl clinical-border max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 sm:h-60 bg-[#EBF3F0]">
              <ResilientImage
                src={resolveMediaUrl(activeModalDept.imageKey, mediaOverrides)}
                fallbackSrc={resolveMediaUrl(activeModalDept.featureImageKey, mediaOverrides)}
                alt={activeModalDept.title}
                className="w-full h-full object-cover"
                fallbackTitle={activeModalDept.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F3D3E]/85 via-[#0F3D3E]/30 to-transparent" />

              <button
                type="button"
                onClick={() => setActiveModalDept(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-[#1A2421] hover:bg-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close department details"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-5 left-6 right-6 text-white">
                <p className="text-xs font-medium text-white/85">
                  Department {activeModalDept.indexNumber} · Amulya Hospital Eluru
                </p>
                <h3 id="dept-modal-title" className="font-serif text-2xl sm:text-3xl font-semibold">
                  {language === 'te' ? activeModalDept.titleTe : activeModalDept.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-7">
              {/* Lead Specialist Credentials */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-[#FAF9F6] clinical-border">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-20 rounded-xl overflow-hidden clinical-border bg-[#EBF3F0] shrink-0">
                    <ResilientImage
                      src={resolveMediaUrl(modalDoctor.imageKey, mediaOverrides)}
                      fallbackSrc={resolveMediaUrl(modalDoctor.fallbackImageKey, mediaOverrides)}
                      alt={modalDoctor.name}
                      className="w-full h-full object-cover object-top"
                      fallbackTitle={modalDoctor.name}
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#D95D39]">Department Lead</p>
                    <h4 className="font-serif text-lg font-semibold text-[#1A2421]">
                      {modalDoctor.name}
                    </h4>
                    <p className="text-xs text-[#52605C] mt-0.5">{modalDoctor.qualifications}</p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1.5 text-xs text-[#0F3D3E]">
                      {modalDoctor.fellowships.map((f) => (
                        <span key={f} className="inline-flex items-center gap-1">
                          <Award className="w-3.5 h-3.5 shrink-0" />
                          <span>{f}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const deptId = activeModalDept.id;
                    const docId = modalDoctor.id;
                    setActiveModalDept(null);
                    onBookDepartment(deptId, docId);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#D95D39] hover:bg-[#C24E2B] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Book Consultation
                </button>
              </div>

              {/* Procedures & Diagnostic Support */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-serif text-lg font-semibold text-[#1A2421] mb-3">
                    Specialized Procedures
                  </h4>
                  <ul className="space-y-2 text-sm text-[#1A2421]">
                    {activeModalDept.procedures.map((proc) => (
                      <li key={proc} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#0F3D3E] shrink-0 mt-0.5" />
                        <span>{proc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-serif text-lg font-semibold text-[#1A2421] mb-3">
                    On-Site Diagnostics
                  </h4>
                  <ul className="space-y-2 text-sm text-[#52605C]">
                    {activeModalDept.diagnosticSupport.map((diag) => (
                      <li key={diag} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#D95D39] shrink-0 mt-0.5" />
                        <span>{diag}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* FAQ Accordion */}
              <div className="border-t clinical-divider pt-6">
                <h4 className="font-serif text-lg font-semibold text-[#1A2421] mb-3">
                  Frequently Asked Questions
                </h4>
                <div className="divide-y divide-[#0F3D3E]/12 border border-[#0F3D3E]/12 rounded-xl overflow-hidden">
                  {activeModalDept.faqs.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div key={faq.question} className="bg-[#FAF9F6]">
                        <button
                          type="button"
                          onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                          className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-4 text-sm font-semibold text-[#1A2421] hover:bg-[#EBF3F0]/50 transition-colors cursor-pointer"
                          aria-expanded={isOpen}
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#0F3D3E] shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-4 text-sm text-[#52605C] leading-relaxed">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
