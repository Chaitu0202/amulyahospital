import { useState } from 'react';
import {
  DepartmentId,
  Language,
  MediaAssetKey,
  getMediaOverrides,
  saveMediaOverrides,
} from './data/hospitalData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SymptomTriage } from './components/SymptomTriage';
import { CentersOfExcellence } from './components/CentersOfExcellence';
import { DoctorsSection } from './components/DoctorsSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { OutstationCare } from './components/OutstationCare';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { OpBookingModal } from './components/OpBookingModal';
import { MediaManagerModal } from './components/MediaManagerModal';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState<DepartmentId>('urology');
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>('sree-harsha');
  const [outstationTown, setOutstationTown] = useState<string | undefined>(undefined);

  const [mediaOverrides, setMediaOverrides] = useState<Partial<Record<MediaAssetKey, string>>>(
    () => getMediaOverrides()
  );
  const [mediaModalOpen, setMediaModalOpen] = useState(false);

  const openBooking = (deptId?: DepartmentId, docId?: string, town?: string) => {
    if (deptId) setSelectedDepartment(deptId);
    if (docId) setSelectedDoctorId(docId);
    setOutstationTown(town);
    setBookingModalOpen(true);
  };

  const handleUpdateMediaOverrides = (next: Partial<Record<MediaAssetKey, string>>) => {
    setMediaOverrides(next);
    saveMediaOverrides(next);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1A2421] overflow-x-clip">
      <Navbar
        language={language}
        onToggleLanguage={setLanguage}
        onOpenBooking={() => openBooking()}
        mediaOverrides={mediaOverrides}
      />

      <main className="flex-1">
        <HeroSection
          language={language}
          mediaOverrides={mediaOverrides}
          onOpenBooking={(deptId, docId) => openBooking(deptId, docId)}
        />

        <SymptomTriage
          language={language}
          mediaOverrides={mediaOverrides}
          onConsultDoctor={(deptId, docId) => openBooking(deptId, docId)}
        />

        <CentersOfExcellence
          language={language}
          mediaOverrides={mediaOverrides}
          onBookDepartment={(deptId, docId) => openBooking(deptId, docId)}
        />

        <DoctorsSection
          language={language}
          mediaOverrides={mediaOverrides}
          onBookDoctor={(deptId, docId) => openBooking(deptId, docId)}
        />

        <FacilitiesSection
          language={language}
          mediaOverrides={mediaOverrides}
        />

        <OutstationCare
          language={language}
          onReserveOutstationSlot={(townName) => openBooking('orthopedics', 'chenchaiah', townName)}
        />

        <TestimonialsSection language={language} />

        <ContactSection />

        <FaqSection />
      </main>

      <Footer
        mediaOverrides={mediaOverrides}
        onOpenBooking={() => openBooking()}
        onOpenMediaManager={() => setMediaModalOpen(true)}
      />

      <OpBookingModal
        isOpen={bookingModalOpen}
        initialDepartment={selectedDepartment}
        initialDoctorId={selectedDoctorId}
        outstationTown={outstationTown}
        onClose={() => setBookingModalOpen(false)}
      />

      <MediaManagerModal
        isOpen={mediaModalOpen}
        overrides={mediaOverrides}
        onUpdateOverrides={handleUpdateMediaOverrides}
        onClose={() => setMediaModalOpen(false)}
      />
    </div>
  );
}
