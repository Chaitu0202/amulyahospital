import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  PhoneCall,
  UserCheck,
} from 'lucide-react';
import {
  DOCTORS,
  DepartmentId,
  HOSPITAL_INFO,
  Language,
  MediaAssetKey,
  UI_TRANSLATIONS,
  resolveMediaUrl,
} from '../data/hospitalData';
import { ResilientImage } from './ResilientImage';

export interface BookingDraft {
  departmentId: DepartmentId;
  doctorId: string;
  preferredDate: string;
  timeSlot: 'morning' | 'evening';
  patientName: string;
  whatsappPhone: string;
  outstationTown?: string;
}

interface HeroSectionProps {
  language: Language;
  mediaOverrides: Partial<Record<MediaAssetKey, string>>;
  selectedDepartment: DepartmentId;
  selectedDoctorId: string;
  preselectedTown?: string;
  onSelectDepartment: (dept: DepartmentId) => void;
  onSelectDoctor: (docId: string) => void;
  onGenerateToken: (draft: BookingDraft) => void;
  bookingInputRef: React.RefObject<HTMLInputElement | null>;
}

const DEPARTMENT_OPTIONS: { id: DepartmentId; label: string; labelTe: string; defaultDoc: string }[] =
  [
    {
      id: 'urology',
      label: 'Urology & Andrology',
      labelTe: 'యూరాలజీ & ఆండ్రాలజీ',
      defaultDoc: 'sree-harsha',
    },
    {
      id: 'gynecology',
      label: 'Gynecology & Fertility',
      labelTe: 'గైనకాలజీ & ప్రసూతి',
      defaultDoc: 'amulya',
    },
    {
      id: 'orthopedics',
      label: 'Orthopedics & Trauma',
      labelTe: 'ఆర్థోపెడిక్స్ & ట్రామా',
      defaultDoc: 'chenchaiah',
    },
    {
      id: 'trauma',
      label: 'General / Urgent Trauma',
      labelTe: 'జనరల్ / అత్యవసర ట్రామా',
      defaultDoc: 'chenchaiah',
    },
  ];

function getTodayIso(): string {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().split('T')[0];
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  language,
  mediaOverrides,
  selectedDepartment,
  selectedDoctorId,
  preselectedTown,
  onSelectDepartment,
  onSelectDoctor,
  onGenerateToken,
  bookingInputRef,
}) => {
  const t = UI_TRANSLATIONS[language];
  const [step, setStep] = useState<1 | 2>(1);
  const [preferredDate, setPreferredDate] = useState<string>(getTodayIso);
  const [timeSlot, setTimeSlot] = useState<'morning' | 'evening'>('morning');
  const [patientName, setPatientName] = useState('');
  const [whatsappPhone, setWhatsappPhone] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const bannerKeys: MediaAssetKey[] = ['heroBanner1', 'heroBanner2', 'heroBanner3'];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % bannerKeys.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const filteredDoctors =
    selectedDepartment === 'trauma'
      ? DOCTORS
      : DOCTORS.filter((d) => d.departmentId === selectedDepartment);

  const activeDoctor =
    DOCTORS.find((d) => d.id === selectedDoctorId) || filteredDoctors[0] || DOCTORS[0];

  const handleDepartmentChange = (deptId: DepartmentId) => {
    onSelectDepartment(deptId);
    const match = DEPARTMENT_OPTIONS.find((opt) => opt.id === deptId);
    if (match) {
      onSelectDoctor(match.defaultDoc);
    }
  };

  const handleStepTwoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = patientName.trim();
    const digitsOnly = whatsappPhone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setFormError('Please enter the patient’s full name.');
      return;
    }
    if (digitsOnly.length < 10) {
      setFormError('Please enter a valid 10-digit WhatsApp / mobile number.');
      return;
    }

    setFormError(null);
    onGenerateToken({
      departmentId: selectedDepartment,
      doctorId: activeDoctor.id,
      preferredDate,
      timeSlot,
      patientName: trimmedName,
      whatsappPhone: digitsOnly.slice(-10),
      outstationTown: preselectedTown,
    });
  };

  return (
    <section id="top" className="pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Editorial Authority Copy */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-[13px] font-medium text-[#52605C] tracking-wide mb-4">
                {t.heroKicker}
              </p>

              <h1
                className="font-serif font-semibold text-[#1A2421] tracking-tight leading-[1.12] mb-5"
                style={{ fontSize: 'clamp(2.15rem, 3.8vw, 3.35rem)' }}
              >
                {t.heroTitle}
              </h1>

              <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#52605C] max-w-xl mb-8">
                {t.heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-8">
                <a
                  href="#quick-booking-card"
                  onClick={() => {
                    setStep(1);
                    setTimeout(() => bookingInputRef.current?.focus(), 180);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-[15px] font-semibold text-white bg-[#D95D39] hover:bg-[#C24E2B] rounded-xl transition-colors whitespace-nowrap shrink-0 shadow-xs"
                >
                  <span>{t.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={HOSPITAL_INFO.landlineHref}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-[15px] font-semibold text-[#0F3D3E] bg-[#EBF3F0] hover:bg-[#dce9e4] rounded-xl transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  <PhoneCall className="w-4 h-4 text-[#DC2626]" />
                  <span>
                    {t.heroEmergencyCta}: {HOSPITAL_INFO.landline}
                  </span>
                </a>
              </div>
            </div>

            {/* Real Facility Photo Preview Frame */}
            <div className="relative rounded-2xl overflow-hidden clinical-border bg-[#EBF3F0] h-[230px] sm:h-[260px]">
              <ResilientImage
                src={resolveMediaUrl(bannerKeys[activeSlide], mediaOverrides)}
                alt="Amulya Hospital Eluru — Clinical Care & Surgical Facility"
                className="w-full h-full object-cover object-center transition-opacity duration-300"
                fallbackTitle="Amulya Hospital, Eluru"
                fallbackSubtitle="Rama Mahal Centre, Ramachandra Rao Pet"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F3D3E]/80 via-[#0F3D3E]/20 to-transparent pointer-events-none" />

              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 flex items-end justify-between gap-4 text-white">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-white/85">
                    Amulya Hospital · Eluru
                  </p>
                  <p className="font-serif text-base sm:text-lg font-semibold leading-snug truncate">
                    OP Timings: Mon–Sat, 9:00 AM – 9:00 PM
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSlide((prev) => (prev - 1 + bannerKeys.length) % bannerKeys.length)
                    }
                    className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 backdrop-blur-sm flex items-center justify-center text-white transition-colors cursor-pointer"
                    aria-label="Previous hospital photo"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSlide((prev) => (prev + 1) % bannerKeys.length)}
                    className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 backdrop-blur-sm flex items-center justify-center text-white transition-colors cursor-pointer"
                    aria-label="Next hospital photo"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 2-Step Quick OP Booking Card */}
          <div id="quick-booking-card" className="lg:col-span-6 flex flex-col">
            <div className="bg-white rounded-2xl clinical-border p-6 sm:p-8 shadow-sm flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4 pb-5 border-b clinical-divider">
                  <div>
                    <p className="text-xs font-semibold text-[#D95D39] tracking-wide mb-1">
                      {t.bookingSubtitle}
                    </p>
                    <h2 className="font-serif text-2xl font-semibold text-[#1A2421]">
                      {t.bookingTitle}
                    </h2>
                  </div>
                  <div className="flex items-center gap-1 p-1 bg-[#EBF3F0] rounded-lg shrink-0">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        step === 1
                          ? 'bg-white text-[#0F3D3E] shadow-xs'
                          : 'text-[#52605C] hover:text-[#1A2421]'
                      }`}
                    >
                      1. Specialist
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        step === 2
                          ? 'bg-white text-[#0F3D3E] shadow-xs'
                          : 'text-[#52605C] hover:text-[#1A2421]'
                      }`}
                    >
                      2. Patient
                    </button>
                  </div>
                </div>

                {preselectedTown && (
                  <div className="mt-4 px-3.5 py-2 rounded-xl bg-[#EBF3F0] text-xs font-medium text-[#0F3D3E] flex items-center justify-between">
                    <span>Outstation Fast-Track Selected: {preselectedTown}</span>
                    <span className="text-[#52605C]">Same-Day Lab + Review</span>
                  </div>
                )}

                {step === 1 ? (
                  <div className="mt-5 space-y-5">
                    <div>
                      <label className="block text-xs font-semibold text-[#52605C] mb-2">
                        Select Clinical Department
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {DEPARTMENT_OPTIONS.map((dept) => {
                          const isSelected = selectedDepartment === dept.id;
                          return (
                            <button
                              key={dept.id}
                              type="button"
                              onClick={() => handleDepartmentChange(dept.id)}
                              className={`text-left px-3.5 py-2.5 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-[#0F3D3E] text-white border-[#0F3D3E]'
                                  : 'bg-[#FAF9F6] text-[#1A2421] border-[#0F3D3E]/12 hover:bg-[#EBF3F0]'
                              }`}
                            >
                              {language === 'te' ? dept.labelTe : dept.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="hero-doctor-select"
                        className="block text-xs font-semibold text-[#52605C] mb-2"
                      >
                        Consulting Specialist
                      </label>
                      <select
                        id="hero-doctor-select"
                        value={activeDoctor.id}
                        onChange={(e) => onSelectDoctor(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F3D3E]/18 bg-[#FAF9F6] text-sm font-medium text-[#1A2421] focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]"
                      >
                        {filteredDoctors.map((doc) => (
                          <option key={doc.id} value={doc.id}>
                            {doc.name} — {doc.qualifications}
                          </option>
                        ))}
                      </select>
                      <p className="mt-1.5 text-xs text-[#52605C] flex items-center gap-1.5">
                        <UserCheck className="w-3.5 h-3.5 text-[#0F3D3E] shrink-0" />
                        <span>{activeDoctor.role}</span>
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="hero-op-date"
                          className="block text-xs font-semibold text-[#52605C] mb-2"
                        >
                          Preferred Date
                        </label>
                        <div className="relative">
                          <Calendar className="w-4 h-4 text-[#52605C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            id="hero-op-date"
                            type="date"
                            min={getTodayIso()}
                            value={preferredDate}
                            onChange={(e) => setPreferredDate(e.target.value)}
                            className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#0F3D3E]/18 bg-[#FAF9F6] text-sm font-medium text-[#1A2421] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]"
                          />
                        </div>
                      </div>

                      <div>
                        <span className="block text-xs font-semibold text-[#52605C] mb-2">
                          Preferred OP Session
                        </span>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setTimeSlot('morning')}
                            className={`px-2.5 py-2 rounded-xl border text-left transition-colors cursor-pointer ${
                              timeSlot === 'morning'
                                ? 'bg-[#EBF3F0] border-[#0F3D3E] text-[#0F3D3E]'
                                : 'bg-[#FAF9F6] border-[#0F3D3E]/12 text-[#52605C]'
                            }`}
                          >
                            <span className="block text-xs font-semibold">Morning</span>
                            <span className="block text-[11px] tabular-nums">9:30–1:00</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setTimeSlot('evening')}
                            className={`px-2.5 py-2 rounded-xl border text-left transition-colors cursor-pointer ${
                              timeSlot === 'evening'
                                ? 'bg-[#EBF3F0] border-[#0F3D3E] text-[#0F3D3E]'
                                : 'bg-[#FAF9F6] border-[#0F3D3E]/12 text-[#52605C]'
                            }`}
                          >
                            <span className="block text-xs font-semibold">Evening</span>
                            <span className="block text-[11px] tabular-nums">4:00–8:30</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setStep(2);
                        setTimeout(() => bookingInputRef.current?.focus(), 60);
                      }}
                      className="w-full py-3.5 px-5 rounded-xl bg-[#D95D39] hover:bg-[#C24E2B] text-white font-semibold text-[15px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>Continue to Patient Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleStepTwoSubmit} className="mt-5 space-y-4">
                    <div className="p-3.5 rounded-xl bg-[#EBF3F0]/70 border border-[#0F3D3E]/10 text-xs text-[#1A2421] flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold text-[#0F3D3E] truncate">{activeDoctor.name}</p>
                        <p className="text-[#52605C] tabular-nums mt-0.5">
                          {preferredDate} ·{' '}
                          {timeSlot === 'morning' ? '9:30 AM – 1:00 PM' : '4:00 PM – 8:30 PM'}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-xs font-semibold text-[#D95D39] hover:underline shrink-0 cursor-pointer"
                      >
                        Change
                      </button>
                    </div>

                    <div>
                      <label
                        htmlFor="patient-name-input"
                        className="block text-xs font-semibold text-[#52605C] mb-1.5"
                      >
                        Patient Full Name
                      </label>
                      <input
                        ref={bookingInputRef}
                        id="patient-name-input"
                        type="text"
                        required
                        placeholder="e.g., Srinivasa Rao"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F3D3E]/18 bg-[#FAF9F6] text-sm text-[#1A2421] focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="patient-phone-input"
                        className="block text-xs font-semibold text-[#52605C] mb-1.5"
                      >
                        WhatsApp / Mobile Number (for OP Token Pass)
                      </label>
                      <input
                        id="patient-phone-input"
                        type="tel"
                        required
                        inputMode="numeric"
                        placeholder="10-digit mobile number"
                        value={whatsappPhone}
                        onChange={(e) => setWhatsappPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F3D3E]/18 bg-[#FAF9F6] text-sm text-[#1A2421] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]"
                      />
                    </div>

                    {formError && (
                      <p className="text-xs font-medium text-[#DC2626]" role="alert">
                        {formError}
                      </p>
                    )}

                    <div className="flex items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="px-4 py-3 rounded-xl border border-[#0F3D3E]/15 text-sm font-semibold text-[#1A2421] hover:bg-[#FAF9F6] transition-colors cursor-pointer"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="flex-1 py-3 px-5 rounded-xl bg-[#D95D39] hover:bg-[#C24E2B] text-white font-semibold text-[15px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <span>Generate Instant OP Token</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                )}
              </div>

              <div className="mt-5 pt-4 border-t clinical-divider flex items-center justify-between gap-3 text-xs text-[#52605C]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#0F3D3E]" />
                  <span>Afternoon break: 1:00 PM – 3:30 PM</span>
                </span>
                <span className="tabular-nums font-medium text-[#0F3D3E]">
                  WhatsApp Desk: {HOSPITAL_INFO.whatsappDisplay}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Item Trust Bar Below Hero Split */}
        <div className="mt-10 bg-white rounded-2xl clinical-border grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#0F3D3E]/12">
          {t.trustItems.map((item, idx) => (
            <div key={idx} className="px-5 py-5 sm:px-6 sm:py-6">
              <p className="font-serif text-2xl sm:text-[26px] font-semibold text-[#0F3D3E] tabular-nums leading-tight">
                {item.metric}
              </p>
              <p className="text-sm text-[#52605C] mt-1">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
