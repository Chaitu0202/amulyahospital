import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Printer,
  X,
} from 'lucide-react';
import { DOCTORS, DepartmentId, HOSPITAL_INFO } from '../data/hospitalData';

export interface BookingModalProps {
  isOpen: boolean;
  initialDepartment: DepartmentId;
  initialDoctorId: string;
  outstationTown?: string;
  onClose: () => void;
}

const DEPARTMENT_CHOICES: { id: DepartmentId; label: string; defaultDoc: string }[] = [
  { id: 'urology', label: 'Urology & Andrology', defaultDoc: 'sree-harsha' },
  { id: 'gynecology', label: 'Gynecology, Maternity & Fertility', defaultDoc: 'amulya' },
  { id: 'orthopedics', label: 'Orthopedics & Trauma Care', defaultDoc: 'chenchaiah' },
  { id: 'trauma', label: '24/7 Accident / Urgent Trauma', defaultDoc: 'chenchaiah' },
];

function getTodayIso(): string {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().split('T')[0];
}

function buildQrCells(seedText: string): boolean[][] {
  const size = 21;
  const grid: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));

  const drawFinder = (r0: number, c0: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const isEdge = r === 0 || r === 6 || c === 0 || c === 6;
        const isCore = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[r0 + r][c0 + c] = isEdge || isCore;
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if ((r < 8 && c < 8) || (r < 8 && c >= size - 8) || (r >= size - 8 && c < 8)) continue;
      hash ^= (r * 31 + c * 17) & 0xff;
      hash = Math.imul(hash, 16777619);
      grid[r][c] = (hash & 1) === 1;
    }
  }

  return grid;
}

export const OpBookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  initialDepartment,
  initialDoctorId,
  outstationTown,
  onClose,
}) => {
  const [departmentId, setDepartmentId] = useState<DepartmentId>(initialDepartment);
  const [doctorId, setDoctorId] = useState<string>(initialDoctorId);
  const [preferredDate, setPreferredDate] = useState<string>(getTodayIso);
  const [timeSlot, setTimeSlot] = useState<'morning' | 'evening'>('morning');
  const [patientName, setPatientName] = useState('');
  const [whatsappPhone, setWhatsappPhone] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [tokenCode, setTokenCode] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setDepartmentId(initialDepartment);
      setDoctorId(initialDoctorId);
      setTokenCode(null);
      setError(null);
    }
  }, [isOpen, initialDepartment, initialDoctorId]);

  const filteredDoctors =
    departmentId === 'trauma'
      ? DOCTORS
      : DOCTORS.filter((d) => d.departmentId === departmentId);

  const activeDoctor =
    DOCTORS.find((d) => d.id === doctorId) || filteredDoctors[0] || DOCTORS[0];

  const qrGrid = useMemo(
    () => buildQrCells(`${tokenCode || 'AH'}-${patientName}`),
    [tokenCode, patientName]
  );

  if (!isOpen) return null;

  const handleDeptChange = (nextDept: DepartmentId) => {
    setDepartmentId(nextDept);
    const match = DEPARTMENT_CHOICES.find((d) => d.id === nextDept);
    if (match) setDoctorId(match.defaultDoc);
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = whatsappPhone.replace(/\D/g, '');
    if (patientName.trim().length < 2) {
      setError('Please enter the patient’s full name.');
      return;
    }
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit WhatsApp / mobile number.');
      return;
    }
    setError(null);
    const prefixes: Record<DepartmentId, string> = {
      urology: 'URO',
      gynecology: 'GYN',
      orthopedics: 'ORT',
      trauma: 'TRM',
    };
    const seq = Math.floor(101 + (Date.now() % 890));
    setTokenCode(`AH-${prefixes[departmentId]}-${seq}`);
  };

  const slotLabel =
    timeSlot === 'morning' ? 'Morning (9:30 AM – 1:00 PM)' : 'Evening (4:00 PM – 8:30 PM)';

  const whatsappUrl = `https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${encodeURIComponent(
    [
      `*Amulya Hospital Eluru — OP Token Request*`,
      `Token Ref: ${tokenCode}`,
      `Patient: ${patientName.trim()}`,
      `Mobile: ${whatsappPhone.replace(/\D/g, '').slice(-10)}`,
      `Department: ${departmentId.toUpperCase()}`,
      `Doctor: ${activeDoctor.name}`,
      `Date: ${preferredDate}`,
      `Session: ${slotLabel}`,
      outstationTown ? `Outstation Fast-Track: ${outstationTown}` : null,
    ]
      .filter(Boolean)
      .join('\n')
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F3D3E]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl border border-[#0F3D3E]/15 max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#0F3D3E] text-white px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-amber-200 uppercase tracking-wider">
              Instant OPD · 30-Second Token
            </p>
            <h3 className="text-2xl font-extrabold font-heading mt-0.5">
              {tokenCode ? 'Reservation Confirmed' : 'Book Doctor Consultation'}
            </h3>
            <p className="text-xs text-white/80 mt-0.5">{HOSPITAL_INFO.addressShort}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!tokenCode ? (
          <form onSubmit={handleConfirm} className="p-6 space-y-4">
            {outstationTown && (
              <div className="px-3.5 py-2 rounded-xl bg-[#EBF3F0] text-xs font-bold text-[#0F3D3E] flex items-center justify-between">
                <span>Outstation Fast-Track: {outstationTown}</span>
                <span className="text-[#D95D39]">Same-Day Priority</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-[#52605C] mb-1.5">
                Specialty / Department
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {DEPARTMENT_CHOICES.map((dept) => (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => handleDeptChange(dept.id)}
                    className={`px-3 py-2.5 rounded-xl border text-left text-xs font-bold transition-colors cursor-pointer ${
                      departmentId === dept.id
                        ? 'bg-[#0F3D3E] text-white border-[#0F3D3E]'
                        : 'bg-[#FAF9F6] text-[#1A2421] border-[#0F3D3E]/15 hover:bg-[#EBF3F0]'
                    }`}
                  >
                    {dept.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="modal-doctor-select"
                className="block text-xs font-bold text-[#52605C] mb-1.5"
              >
                Consulting Doctor
              </label>
              <select
                id="modal-doctor-select"
                value={activeDoctor.id}
                onChange={(e) => setDoctorId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F3D3E]/20 bg-[#FAF9F6] text-xs font-semibold text-[#1A2421] focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]"
              >
                {filteredDoctors.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.name} ({doc.qualifications})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="modal-op-date"
                  className="block text-xs font-bold text-[#52605C] mb-1.5"
                >
                  Preferred Date
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-[#52605C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="modal-op-date"
                    type="date"
                    min={getTodayIso()}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#0F3D3E]/20 bg-[#FAF9F6] text-xs font-semibold text-[#1A2421] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-bold text-[#52605C] mb-1.5">
                  Preferred Time Slot
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setTimeSlot('morning')}
                    className={`p-2 rounded-xl border text-left cursor-pointer ${
                      timeSlot === 'morning'
                        ? 'bg-[#EBF3F0] border-[#0F3D3E] text-[#0F3D3E]'
                        : 'bg-[#FAF9F6] border-[#0F3D3E]/12 text-[#52605C]'
                    }`}
                  >
                    <span className="block text-[11px] font-bold">Morning</span>
                    <span className="block text-[10px] tabular-nums">9:30–1:00</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTimeSlot('evening')}
                    className={`p-2 rounded-xl border text-left cursor-pointer ${
                      timeSlot === 'evening'
                        ? 'bg-[#EBF3F0] border-[#0F3D3E] text-[#0F3D3E]'
                        : 'bg-[#FAF9F6] border-[#0F3D3E]/12 text-[#52605C]'
                    }`}
                  >
                    <span className="block text-[11px] font-bold">Evening</span>
                    <span className="block text-[10px] tabular-nums">4:00–8:30</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="modal-patient-name"
                  className="block text-xs font-bold text-[#52605C] mb-1.5"
                >
                  Patient Full Name *
                </label>
                <input
                  id="modal-patient-name"
                  type="text"
                  required
                  placeholder="Enter full name"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F3D3E]/20 bg-[#FAF9F6] text-xs text-[#1A2421] focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-patient-phone"
                  className="block text-xs font-bold text-[#52605C] mb-1.5"
                >
                  Mobile / WhatsApp Number *
                </label>
                <input
                  id="modal-patient-phone"
                  type="tel"
                  required
                  inputMode="numeric"
                  placeholder="10-digit mobile"
                  value={whatsappPhone}
                  onChange={(e) => setWhatsappPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F3D3E]/20 bg-[#FAF9F6] text-xs text-[#1A2421] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]"
                />
              </div>
            </div>

            {error && (
              <p className="text-xs font-semibold text-[#DC2626]" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 px-5 rounded-full bg-[#D95D39] hover:bg-[#C24E2B] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
            >
              <span>Confirm Appointment &amp; Generate OPD Token</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-center text-[11px] text-[#52605C] tabular-nums">
              OPD Helpline: {HOSPITAL_INFO.landline} · WhatsApp: {HOSPITAL_INFO.whatsappDisplay}
            </p>
          </form>
        ) : (
          <div className="p-6 space-y-5">
            <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#FAF9F6] border border-[#0F3D3E]/15">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F3D3E] mb-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Digital OP Token Pass</span>
                </div>
                <p className="text-3xl font-black text-[#D95D39] font-heading tabular-nums">
                  {tokenCode}
                </p>
                <p className="text-[11px] text-[#52605C] mt-1">
                  Present this token at Amulya Hospital OPD Reception
                </p>
              </div>

              <div className="p-2 bg-white rounded-xl border border-[#0F3D3E]/15 shrink-0">
                <svg
                  width="80"
                  height="80"
                  viewBox="0 0 21 21"
                  shapeRendering="crispEdges"
                  aria-label={`QR Code ${tokenCode}`}
                >
                  <rect width="21" height="21" fill="#FFFFFF" />
                  {qrGrid.map((row, rIdx) =>
                    row.map((filled, cIdx) =>
                      filled ? (
                        <rect
                          key={`${rIdx}-${cIdx}`}
                          x={cIdx}
                          y={rIdx}
                          width="1"
                          height="1"
                          fill="#0F3D3E"
                        />
                      ) : null
                    )
                  )}
                </svg>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <dt className="text-[#52605C]">Patient Name</dt>
                <dd className="font-bold text-[#1A2421] mt-0.5">{patientName}</dd>
              </div>
              <div>
                <dt className="text-[#52605C]">WhatsApp Contact</dt>
                <dd className="font-bold text-[#1A2421] tabular-nums mt-0.5">
                  +91 {whatsappPhone.replace(/\D/g, '').slice(-10)}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-[#52605C]">Consulting Doctor</dt>
                <dd className="font-bold text-[#0F3D3E] mt-0.5">{activeDoctor.name}</dd>
              </div>
              <div>
                <dt className="text-[#52605C]">Date</dt>
                <dd className="font-bold text-[#1A2421] tabular-nums mt-0.5">{preferredDate}</dd>
              </div>
              <div>
                <dt className="text-[#52605C]">Session</dt>
                <dd className="font-bold text-[#1A2421] tabular-nums mt-0.5">{slotLabel}</dd>
              </div>
            </dl>

            <div className="space-y-2.5 pt-2 border-t border-[#0F3D3E]/12">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-full bg-[#0F3D3E] hover:bg-[#0A2B2C] text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Token to WhatsApp (+91 93479 63301)</span>
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={HOSPITAL_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-4 rounded-full bg-[#FAF9F6] border border-[#0F3D3E]/15 hover:bg-[#EBF3F0] text-xs font-bold text-[#1A2421] flex items-center justify-center gap-1.5"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#D95D39]" />
                  <span>Google Maps</span>
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="py-2.5 px-4 rounded-full bg-[#FAF9F6] border border-[#0F3D3E]/15 hover:bg-[#EBF3F0] text-xs font-bold text-[#1A2421] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 text-[#0F3D3E]" />
                  <span>Print Pass</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
