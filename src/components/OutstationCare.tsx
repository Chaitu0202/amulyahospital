import React, { useState } from 'react';
import { ArrowRight, Car, Clock, MapPin } from 'lucide-react';
import {
  CATCHMENT_TOWNS,
  Language,
  UI_TRANSLATIONS,
} from '../data/hospitalData';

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
    <section id="outstation" className="py-14 sm:py-20 bg-[#0F3D3E] text-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#F59E85] mb-2">{t.outstationKicker}</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight mb-4">
              {t.outstationTitle}
            </h2>
            <p className="text-[16px] text-white/80 leading-relaxed mb-6">
              Patients traveling from neighboring towns receive coordinated morning slots so blood
              investigations, X-ray or Ultrasound imaging, and specialist review are completed in a
              single Eluru visit.
            </p>

            {/* Interactive 8-Town Selector */}
            <p className="text-xs font-semibold text-white/75 uppercase tracking-wider mb-3">
              Select Your Town
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CATCHMENT_TOWNS.map((town) => {
                const isActive = town.name === selectedTown.name;
                return (
                  <button
                    key={town.name}
                    type="button"
                    onClick={() => setSelectedTownName(town.name)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-semibold text-left transition-colors cursor-pointer truncate ${
                      isActive
                        ? 'bg-[#D95D39] text-white'
                        : 'bg-white/10 text-white/90 hover:bg-white/20'
                    }`}
                    title={town.name}
                  >
                    {language === 'te' ? town.nameTe : town.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic Priority Pass Preview */}
          <div className="lg:col-span-6">
            <div className="bg-white text-[#1A2421] rounded-2xl p-6 sm:p-8 shadow-lg">
              <div className="flex items-start justify-between gap-4 pb-5 border-b clinical-divider">
                <div>
                  <p className="text-xs font-semibold text-[#D95D39] mb-1">
                    Regional Fast-Track Coordination
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#1A2421]">
                    {language === 'te' ? selectedTown.nameTe : selectedTown.name} → Amulya Hospital
                  </h3>
                </div>
                <span className="text-sm font-semibold text-[#0F3D3E] tabular-nums shrink-0">
                  ~{selectedTown.distanceKm} km
                </span>
              </div>

              <div className="py-5 space-y-4">
                <div className="flex items-start gap-3">
                  <Car className="w-5 h-5 text-[#0F3D3E] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-[#52605C]">Typical Travel Time</p>
                    <p className="text-sm font-medium text-[#1A2421] tabular-nums">
                      {selectedTown.driveTime} ({selectedTown.corridor})
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#0F3D3E] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-[#52605C]">
                      Same-Day Lab + Scan + Specialist Consultation
                    </p>
                    <p className="text-sm font-medium text-[#1A2421] tabular-nums">
                      {selectedTown.recommendedWindow}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D95D39] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-[#52605C]">Arrival Destination</p>
                    <p className="text-sm text-[#1A2421]">
                      Rama Mahal Centre, Gentsgate Rd, Ramachandra Rao Pet, Eluru
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onReserveOutstationSlot(selectedTown.name)}
                className="w-full py-3.5 px-5 rounded-xl bg-[#D95D39] hover:bg-[#C24E2B] text-white font-semibold text-[15px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Reserve {selectedTown.name} Priority OP Slot</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
