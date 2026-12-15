import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, ShieldCheck, Star } from 'lucide-react';
import {
  INSURANCE_PARTNERS,
  Language,
  PATIENT_REVIEWS,
  UI_TRANSLATIONS,
} from '../data/hospitalData';

interface TestimonialsSectionProps {
  language: Language;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ language }) => {
  const t = UI_TRANSLATIONS[language];
  const [activeIdx, setActiveIdx] = useState(0);

  const prevReview = () =>
    setActiveIdx((prev) => (prev - 1 + PATIENT_REVIEWS.length) % PATIENT_REVIEWS.length);
  const nextReview = () => setActiveIdx((prev) => (prev + 1) % PATIENT_REVIEWS.length);

  const featured = PATIENT_REVIEWS[activeIdx];

  return (
    <section
      id="testimonials"
      className="py-14 sm:py-24 bg-white border-t border-[#0F3D3E]/12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBF3F0] text-[#0F3D3E] text-xs font-bold uppercase tracking-wider mb-3">
            <Star className="w-4 h-4 fill-[#D95D39] text-[#D95D39]" />
            <span>{t.storiesBadge}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1A2421] font-heading">
            {t.storiesTitle}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#52605C]">{t.storiesSubtitle}</p>
        </div>

        {/* Featured Review Carousel Box */}
        <div className="bg-[#FAF9F6] rounded-3xl p-6 sm:p-10 border border-[#0F3D3E]/15 shadow-sm mb-8 sm:mb-10">
          <div className="space-y-6">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 fill-[#D95D39] text-[#D95D39]"
                  aria-hidden="true"
                />
              ))}
              <span className="ml-2 text-xs font-bold text-[#1A2421]">
                Verified Patient Experience
              </span>
            </div>

            <blockquote className="text-base sm:text-xl font-medium leading-relaxed text-[#1A2421] italic min-h-[3.5rem]">
              “{featured.quote}”
            </blockquote>

            <div className="pt-4 border-t border-[#0F3D3E]/12 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-bold text-base sm:text-lg text-[#1A2421] font-heading">
                  {featured.patientName}
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#52605C] mt-0.5">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#0F3D3E]" />
                    <span>{featured.location}</span>
                  </span>
                  <span aria-hidden="true">•</span>
                  <span className="text-[#0F3D3E] font-semibold">{featured.department}</span>
                </div>
                <div className="text-xs text-[#52605C] mt-1">
                  Consulted:{' '}
                  <span className="text-[#1A2421] font-bold">{featured.doctorName}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={prevReview}
                  className="p-3 rounded-full bg-white hover:bg-[#0F3D3E] hover:text-white text-[#1A2421] transition-all border border-[#0F3D3E]/15 shadow-sm cursor-pointer"
                  aria-label="Previous review"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={nextReview}
                  className="p-3 rounded-full bg-white hover:bg-[#0F3D3E] hover:text-white text-[#1A2421] transition-all border border-[#0F3D3E]/15 shadow-sm cursor-pointer"
                  aria-label="Next review"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Equal-Height Verified Reviews 4-Card Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12 sm:mb-14">
          {PATIENT_REVIEWS.map((review, idx) => (
            <button
              key={review.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`bg-white rounded-3xl p-5 sm:p-6 border text-left transition-all flex flex-col justify-between gap-4 h-full cursor-pointer ${
                idx === activeIdx
                  ? 'border-[#0F3D3E] shadow-md ring-1 ring-[#0F3D3E]/15'
                  : 'border-[#0F3D3E]/12 shadow-xs hover:shadow-md'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, s) => (
                    <Star
                      key={s}
                      className="w-3.5 h-3.5 fill-[#D95D39] text-[#D95D39]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-[#1A2421] leading-relaxed">
                  “{review.quote}”
                </p>
              </div>
              <div className="pt-3 border-t border-[#0F3D3E]/10 text-xs w-full">
                <div className="font-bold text-[#1A2421] font-heading">{review.patientName}</div>
                <div className="text-[#0F3D3E] font-semibold mt-0.5">{review.doctorName}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Insurance & Cashless Strip */}
        <div className="bg-[#EBF3F0]/65 rounded-3xl p-6 sm:p-8 border border-[#0F3D3E]/15 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F3D3E] mb-2">
            <ShieldCheck className="w-4 h-4 text-[#D95D39]" />
            <span>Insurance &amp; Cashless Facility</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-[#1A2421] font-heading">
            Major Health Insurance, Aarogyasri &amp; EHS Supported
          </h3>
          <p className="text-xs sm:text-sm text-[#52605C] max-w-2xl mx-auto mt-2 mb-6">
            Cashless pre-authorization and transparent billing guidance at our dedicated Reception
            &amp; Insurance Desk.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {INSURANCE_PARTNERS.map((partner) => (
              <div
                key={partner}
                className="bg-white p-3.5 rounded-2xl border border-[#0F3D3E]/12 shadow-2xs flex items-center justify-center text-xs font-bold text-[#1A2421] text-center min-h-[56px]"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
