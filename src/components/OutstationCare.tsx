import React, { useState } from 'react';
import { ArrowRight, Car, Clock, MapPin, Navigation } from 'lucide-react';
import { CATCHMENT_TOWNS, Language, UI_TRANSLATIONS } from '../data/hospitalData';

interface OutstationCareProps {
  language: Language;
  onReserveOutstationSlot: (townName: string) => void;
}

export const OutstationCare: React.FC<OutstationCareProps> = ({
  language,
  onReserveOutstationSlot,
}) => {
  const t = UI_TRANSLATIONS[language];
  const [selectedTownName, setSelectedTownName] = useState<string>(CATCHMENT_TOWNS[0].name);

  const selectedTown =
    CATCHMENT_TOWNS.find((town) => town.name === selectedTownName) || CATCHMENT_TOWNS[0];

  return (
    <section id="outstation" className="py-16 sm:py-24 bg-[#FAF9F6] border-t border-[#0F3D3E]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Exact 4S Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBF3F0] text-[#0F3D3E] text-xs font-bold uppercase tracking-wider mb-3">
            <Navigation className="w-4 h-4 text-[#D95D39]" />
            <span>{t.outstationBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A2421] font-heading">
            {t.outstationTitle}
          </h2>
          <p className="mt-3 text-base text-[#52605C]">
            Families traveling from surrounding towns receive priority morning coordination so
            diagnostics, scans, and specialist review are completed in a single trip.
          </p>
        </div>

        {/* 8-Town Selector Cards + Highlighted Priority Slot Card (4S Card Aesthetic) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {CATCHMENT_TOWNS.map((town) => {
            const isSelected = town.name === selectedTown.name;
            return (
              <button
                key={town.name}
                type="button"
                onClick={() => setSelectedTownName(town.name)}
                className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#0F3D3E] text-white border-[#0F3D3E] shadow-lg'
                    : 'bg-white text-[#1A2421] border-[#0F3D3E]/12 hover:bg-[#EBF3F0]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-sm truncate font-heading">
                    {language === 'te' ? town.nameTe : town.name}
                  </span>
                  <span
                    className={`text-[11px] font-bold tabular-nums shrink-0 ${
                      isSelected ? 'text-amber-200' : 'text-[#D95D39]'
                    }`}
                  >
                    {town.distanceKm} km
                  </span>
                </div>
                <p
                  className={`text-[11px] mt-1 truncate ${
                    isSelected ? 'text-white/80' : 'text-[#52605C]'
                  }`}
                >
                  {town.driveTime}
                </p>
              </button>
            );
          })}
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#0F3D3E]/20 shadow-xl ring-2 ring-[#0F3D3E]/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBF3F0] text-[#0F3D3E] text-xs font-bold">
              <span>Same-Day Lab + Scan + Specialist Consultation</span>
            </div>
            <h3 className="text-2xl font-extrabold text-[#1A2421] font-heading">
              {language === 'te' ? selectedTown.nameTe : selectedTown.name} → Amulya Hospital, Eluru
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs text-[#52605C]">
              <div className="flex items-center gap-2 bg-[#FAF9F6] p-3 rounded-xl border border-[#0F3D3E]/10">
                <Car className="w-4 h-4 text-[#0F3D3E] shrink-0" />
                <span className="tabular-nums font-medium text-[#1A2421]">
                  {selectedTown.driveTime}
                </span>
              </div>
              <div className="flex items-center gap-2 bg-[#FAF9F6] p-3 rounded-xl border border-[#0F3D3E]/10">
                <Clock className="w-4 h-4 text-[#D95D39] shrink-0" />
                <span className="font-medium text-[#1A2421]">{selectedTown.recommendedWindow}</span>
              </div>
              <div className="flex items-center gap-2 bg-[#FAF9F6] p-3 rounded-xl border border-[#0F3D3E]/10">
                <MapPin className="w-4 h-4 text-[#0F3D3E] shrink-0" />
                <span className="font-medium text-[#1A2421]">Rama Mahal Centre, Eluru</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onReserveOutstationSlot(selectedTown.name)}
            className="shrink-0 bg-[#D95D39] hover:bg-[#C24E2B] text-white font-bold px-7 py-4 rounded-full text-sm flex items-center justify-center gap-2 shadow-lg transition-all hover:scale-[1.02] cursor-pointer"
          >
            <span>Reserve {selectedTown.name} Fast-Track OP</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
