import React, { useState } from 'react';
import {
  Award,
  CalendarCheck,
  Clock,
  GraduationCap,
  Stethoscope,
  X,
} from 'lucide-react';
import {
  DOCTORS,
  DepartmentId,
  DoctorProfile,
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

const FILTER_TABS: { id: 'all' | 'orthopedics' | 'urology' | 'gynecology'; label: string }[] = [
  { id: 'all', label: 'All Specialists' },
  { id: 'orthopedics', label: 'Orthopedics & Trauma' },
  { id: 'urology', label: 'Urology & Andrology' },
  { id: 'gynecology', label: 'Gynecology & Fertility' },
];

export const DoctorsSection: React.FC<DoctorsSectionProps> = ({
  language,
  mediaOverrides,
  onBookDoctor,
}) => {
  const t = UI_TRANSLATIONS[language];
  const [filterDept, setFilterDept] = useState<'all' | 'orthopedics' | 'urology' | 'gynecology'>(
    'all'
  );
  const [profileDoc, setProfileDoc] = useState<DoctorProfile | null>(null);

  const visibleDoctors = DOCTORS.filter((d) =>
    filterDept === 'all' ? true : d.departmentId === filterDept
  );

  return (
    <section id="doctors" className="py-14 sm:py-24 bg-[#FAF9F6] border-t border-[#0F3D3E]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBF3F0] text-[#0F3D3E] text-xs font-bold uppercase tracking-wider mb-3">
            <Stethoscope className="w-4 h-4 text-[#D95D39]" />
            <span>{t.doctorsBadge}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1A2421] font-heading">
            {t.doctorsTitle}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#52605C]">{t.doctorsSubtitle}</p>

          <div className="flex items-center justify-center flex-wrap gap-2 mt-7">
            {FILTER_TABS.map((tab) => {
              const isActive = filterDept === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterDept(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#0F3D3E] text-white shadow-md'
                      : 'bg-white text-[#1A2421] hover:bg-[#EBF3F0] border border-[#0F3D3E]/15'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`grid grid-cols-1 gap-6 ${
            visibleDoctors.length === 1
              ? 'max-w-md mx-auto'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleDoctors.map((doc) => (
            <article
              key={doc.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#0F3D3E]/12 shadow-sm hover:shadow-xl hover:border-[#0F3D3E]/35 transition-all duration-300 flex flex-col group"
            >
              {/* Clean unobstructed portrait with bottom scrim & credential chip */}
              <div className="relative h-72 sm:h-80 overflow-hidden bg-[#EBF3F0]">
                <ResilientImage
                  src={resolveMediaUrl(doc.imageKey, mediaOverrides)}
                  fallbackSrc={resolveMediaUrl(doc.fallbackImageKey, mediaOverrides)}
                  alt={doc.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  fallbackTitle={doc.name}
                  fallbackSubtitle={doc.qualifications}
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0F3D3E]/80 to-transparent pointer-events-none" />
                <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#0F3D3E] shadow-sm">
                  {doc.experienceLabel}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <div className="text-xs font-bold text-[#0F3D3E] uppercase tracking-wide">
                    {language === 'te' ? doc.roleTe : doc.role}
                  </div>
                  <h3 className="text-xl font-bold text-[#1A2421] group-hover:text-[#0F3D3E] transition-colors font-heading">
                    {language === 'te' ? doc.nameTe : doc.name}
                  </h3>
                  <div className="text-xs font-bold text-[#D95D39] leading-snug">
                    {doc.qualifications}
                  </div>
                  <p className="text-xs sm:text-sm text-[#52605C] leading-relaxed pt-1.5">
                    {doc.bio}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-[#0F3D3E]/10">
                  <div className="flex items-center gap-2 text-xs text-[#52605C] tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-[#0F3D3E] shrink-0" />
                    <span className="truncate">{doc.opHours}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onBookDoctor(doc.departmentId, doc.id)}
                      className="py-2.5 px-3 rounded-full bg-[#D95D39] hover:bg-[#C24E2B] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
                      <span>Book OP</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setProfileDoc(doc)}
                      className="py-2.5 px-3 rounded-full bg-[#FAF9F6] hover:bg-[#EBF3F0] text-[#0F3D3E] border border-[#0F3D3E]/15 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      View Profile
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Doctor Full Profile Modal */}
      {profileDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F3D3E]/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setProfileDoc(null)}
        >
          <div
            className="bg-white rounded-3xl border border-[#0F3D3E]/15 max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 sm:p-8 bg-[#0F3D3E] text-white flex items-start justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-20 h-24 rounded-2xl overflow-hidden border-2 border-white/25 bg-[#EBF3F0] shrink-0">
                  <ResilientImage
                    src={resolveMediaUrl(profileDoc.imageKey, mediaOverrides)}
                    fallbackSrc={resolveMediaUrl(profileDoc.fallbackImageKey, mediaOverrides)}
                    alt={profileDoc.name}
                    className="w-full h-full object-cover object-top"
                    fallbackTitle={profileDoc.name}
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-amber-200 uppercase tracking-wider">
                    {profileDoc.role}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-extrabold font-heading mt-0.5">
                    {profileDoc.name}
                  </h3>
                  <p className="text-xs text-white/85 mt-1">{profileDoc.qualifications}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setProfileDoc(null)}
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white cursor-pointer shrink-0"
                aria-label="Close doctor profile"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#D95D39] mb-2">
                  About the Doctor
                </h4>
                <p className="text-sm text-[#52605C] leading-relaxed">{profileDoc.bio}</p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#52605C] mb-2.5">
                  Key Clinical Expertise
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {profileDoc.focusAreas.map((area) => (
                    <div
                      key={area}
                      className="p-3 rounded-xl bg-[#FAF9F6] border border-[#0F3D3E]/10 text-xs font-medium text-[#1A2421]"
                    >
                      · {area}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#0F3D3E]/10">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#52605C] mb-1.5 flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-[#0F3D3E]" />
                    <span>Qualifications &amp; Fellowships</span>
                  </h4>
                  <ul className="text-xs text-[#1A2421] space-y-1">
                    {profileDoc.fellowships.map((f) => (
                      <li key={f} className="flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-[#D95D39] shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#52605C] mb-1.5 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#0F3D3E]" />
                    <span>Consultation OP Timings</span>
                  </h4>
                  <p className="text-xs font-semibold text-[#1A2421] tabular-nums">
                    {profileDoc.opHours}
                  </p>
                  <p className="text-xs text-[#52605C] mt-0.5">{profileDoc.availableDays}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const deptId = profileDoc.departmentId;
                  const docId = profileDoc.id;
                  setProfileDoc(null);
                  onBookDoctor(deptId, docId);
                }}
                className="w-full py-3.5 rounded-full bg-[#D95D39] hover:bg-[#C24E2B] text-white font-bold text-sm transition-colors cursor-pointer"
              >
                Book Appointment with {profileDoc.name}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
