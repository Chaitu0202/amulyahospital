import React from 'react';
import { Quote } from 'lucide-react';
import { Language, PATIENT_REVIEWS, UI_TRANSLATIONS } from '../data/hospitalData';

interface TestimonialsSectionProps {
  language: Language;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ language }) => {
  const t = UI_TRANSLATIONS[language];

  return (
    <section id="stories" className="py-14 sm:py-20 bg-[#FAF9F6] border-t clinical-divider">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-[#D95D39] mb-2">{t.storiesKicker}</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A2421] leading-tight">
            {t.storiesTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PATIENT_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="bg-white rounded-2xl clinical-border p-6 sm:p-7 flex flex-col justify-between gap-5"
            >
              <div>
                <Quote className="w-6 h-6 text-[#D95D39]/70 mb-4" aria-hidden="true" />
                <blockquote className="text-[16px] leading-[1.65] text-[#1A2421]">
                  “{review.quote}”
                </blockquote>
              </div>

              <div className="pt-4 border-t clinical-divider flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <p className="font-serif text-base font-semibold text-[#1A2421]">
                    {review.patientName}
                  </p>
                  <p className="text-[#52605C]">
                    {review.department} · {review.location}
                  </p>
                </div>
                <span className="font-medium text-[#0F3D3E]">{review.doctorName}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
