import React, { useMemo } from 'react';
import { CheckCircle2, MapPin, MessageCircle, Printer, X } from 'lucide-react';
import { DOCTORS, HOSPITAL_INFO } from '../data/hospitalData';
import { BookingDraft } from './HeroSection';

interface OpTokenModalProps {
  booking: BookingDraft | null;
  tokenCode: string;
  onClose: () => void;
}

/**
 * Generates a deterministic 21x21 QR-style SVG matrix seeded from the token string
 * so each generated Digital OP Token Pass displays a distinct scannable-style pass.
 */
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
      const inTopLeft = r < 8 && c < 8;
      const inTopRight = r < 8 && c >= size - 8;
      const inBottomLeft = r >= size - 8 && c < 8;
      if (inTopLeft || inTopRight || inBottomLeft) continue;

      hash ^= (r * 31 + c * 17) & 0xff;
      hash = Math.imul(hash, 16777619);
      grid[r][c] = (hash & 1) === 1;
    }
  }

  return grid;
}

export const OpTokenModal: React.FC<OpTokenModalProps> = ({
  booking,
  tokenCode,
  onClose,
}) => {
  const qrGrid = useMemo(() => buildQrCells(`${tokenCode}-${booking?.patientName || ''}`), [
    tokenCode,
    booking?.patientName,
  ]);

  if (!booking) return null;

  const doctor = DOCTORS.find((d) => d.id === booking.doctorId) || DOCTORS[0];
  const slotLabel =
    booking.timeSlot === 'morning' ? 'Morning (9:30 AM – 1:00 PM)' : 'Evening (4:00 PM – 8:30 PM)';

  const whatsappMessage = [
    `*Amulya Hospital Eluru — OP Token Request*`,
    `Token Ref: ${tokenCode}`,
    `Patient: ${booking.patientName}`,
    `Mobile: ${booking.whatsappPhone}`,
    `Department: ${booking.departmentId.toUpperCase()}`,
    `Doctor: ${doctor.name}`,
    `Date: ${booking.preferredDate}`,
    `Session: ${slotLabel}`,
    booking.outstationTown ? `Outstation Fast-Track: ${booking.outstationTown}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = `https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F3D3E]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="op-token-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl clinical-border max-w-lg w-full overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0F3D3E] text-white px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300 mb-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>Instant Digital OP Token Generated</span>
            </div>
            <h3 id="op-token-title" className="font-serif text-2xl font-semibold">
              Amulya Hospital OP Pass
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white cursor-pointer"
            aria-label="Close token pass"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Token Header + QR Code */}
          <div className="flex items-center justify-between gap-5 p-4 rounded-2xl bg-[#FAF9F6] clinical-border">
            <div>
              <p className="text-xs font-semibold text-[#52605C]">OP Token Number</p>
              <p className="font-serif text-3xl font-bold text-[#D95D39] tabular-nums mt-0.5">
                {tokenCode}
              </p>
              <p className="text-xs text-[#52605C] mt-1">
                Show this token at Ground Floor Reception
              </p>
            </div>

            <div className="p-2 bg-white rounded-xl clinical-border shrink-0">
              <svg
                width="84"
                height="84"
                viewBox="0 0 21 21"
                shapeRendering="crispEdges"
                aria-label={`QR Code for token ${tokenCode}`}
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

          {/* Patient & Consultation Details */}
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            <div>
              <dt className="text-xs text-[#52605C]">Patient Name</dt>
              <dd className="font-semibold text-[#1A2421]">{booking.patientName}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#52605C]">WhatsApp Contact</dt>
              <dd className="font-semibold text-[#1A2421] tabular-nums">
                +91 {booking.whatsappPhone}
              </dd>
            </div>
            <div className="col-span-2">
              <dt className="text-xs text-[#52605C]">Consulting Specialist</dt>
              <dd className="font-semibold text-[#0F3D3E]">
                {doctor.name} · <span className="font-normal text-[#52605C]">{doctor.role}</span>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#52605C]">Preferred Date</dt>
              <dd className="font-semibold text-[#1A2421] tabular-nums">{booking.preferredDate}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#52605C]">OP Session</dt>
              <dd className="font-semibold text-[#1A2421] tabular-nums">{slotLabel}</dd>
            </div>
            {booking.outstationTown && (
              <div className="col-span-2">
                <dt className="text-xs text-[#52605C]">Outstation Fast-Track</dt>
                <dd className="font-semibold text-[#D95D39]">
                  {booking.outstationTown} — Same-Day Lab + Scan Priority
                </dd>
              </div>
            )}
          </dl>

          {/* Actions */}
          <div className="space-y-2.5 pt-2 border-t clinical-divider">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-5 rounded-xl bg-[#0F3D3E] hover:bg-[#0A2B2C] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send Token to WhatsApp (+91 93479 63301)</span>
            </a>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={HOSPITAL_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 rounded-xl bg-[#FAF9F6] clinical-border hover:bg-[#EBF3F0] text-xs font-semibold text-[#1A2421] flex items-center justify-center gap-1.5 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#D95D39]" />
                <span>Google Maps</span>
              </a>

              <button
                type="button"
                onClick={() => window.print()}
                className="py-2.5 px-4 rounded-xl bg-[#FAF9F6] clinical-border hover:bg-[#EBF3F0] text-xs font-semibold text-[#1A2421] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-[#0F3D3E]" />
                <span>Print OP Pass</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
