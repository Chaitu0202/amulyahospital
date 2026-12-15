import { useRef, useState } from 'react';
import {
  DepartmentId,
  Language,
  MediaAssetKey,
  getMediaOverrides,
  saveMediaOverrides,
} from './data/hospitalData';
import { Navbar } from './components/Navbar';
import { BookingDraft, HeroSection } from './components/HeroSection';
import { LegacySection } from './components/LegacySection';
import { SymptomTriage } from './components/SymptomTriage';
import { CentersOfExcellence } from './components/CentersOfExcellence';
import { DoctorsSection } from './components/DoctorsSection';
import { OutstationCare } from './components/OutstationCare';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { OpTokenModal } from './components/OpTokenModal';
import { MediaManagerModal } from './components/MediaManagerModal';

function createTokenCode(dept: DepartmentId): string {
  const prefixes: Record<DepartmentId, string> = {
    urology: 'URO',
    gynecology: 'GYN',
    orthopedics: 'ORT',
    trauma: 'TRM',
  };
  const seq = Math.floor(101 + (Date.now() % 890));
  return `AH-${prefixes[dept]}-${seq}`;
}

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [selectedDepartment, setSelectedDepartment] = useState<DepartmentId>('urology');
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>('sree-harsha');
  const [outstationTown, setOutstationTown] = useState<string | undefined>(undefined);

  const [generatedBooking, setGeneratedBooking] = useState<BookingDraft | null>(null);
  const [tokenCode, setTokenCode] = useState<string>('AH-URO-108');

  const [mediaOverrides, setMediaOverrides] = useState<Partial<Record<MediaAssetKey, string>>>(
    () => getMediaOverrides()
  );
  const [mediaModalOpen, setMediaModalOpen] = useState(false);

  const bookingInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToBooking = () => {
    const el = document.getElementById('quick-booking-card');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleTargetedBooking = (deptId: DepartmentId, docId: string) => {
    setSelectedDepartment(deptId);
    setSelectedDoctorId(docId);
    scrollToBooking();
  };

  const handleOutstationBooking = (townName: string) => {
    setOutstationTown(townName);
    scrollToBooking();
  };

  const handleGenerateToken = (draft: BookingDraft) => {
    setTokenCode(createTokenCode(draft.departmentId));
    setGeneratedBooking(draft);
  };

  const handleUpdateMediaOverrides = (next: Partial<Record<MediaAssetKey, string>>) => {
    setMediaOverrides(next);
    saveMediaOverrides(next);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1A2421]">
      <Navbar
        language={language}
        onToggleLanguage={setLanguage}
        onOpenBooking={scrollToBooking}
        mediaOverrides={mediaOverrides}
      />

      <main className="flex-1">
        <HeroSection
          language={language}
          mediaOverrides={mediaOverrides}
          selectedDepartment={selectedDepartment}
          selectedDoctorId={selectedDoctorId}
          preselectedTown={outstationTown}
          onSelectDepartment={setSelectedDepartment}
          onSelectDoctor={setSelectedDoctorId}
          onGenerateToken={handleGenerateToken}
          bookingInputRef={bookingInputRef}
        />

        <LegacySection language={language} />

        <SymptomTriage
          language={language}
          mediaOverrides={mediaOverrides}
          onConsultDoctor={handleTargetedBooking}
        />

        <CentersOfExcellence
          language={language}
          mediaOverrides={mediaOverrides}
          onBookDepartment={handleTargetedBooking}
        />

        <DoctorsSection
          language={language}
          mediaOverrides={mediaOverrides}
          onBookDoctor={handleTargetedBooking}
        />

        <OutstationCare
          language={language}
          onReserveOutstationSlot={handleOutstationBooking}
        />

        <TestimonialsSection language={language} />
      </main>

      <Footer
        mediaOverrides={mediaOverrides}
        onOpenBooking={scrollToBooking}
        onOpenMediaManager={() => setMediaModalOpen(true)}
      />

      <OpTokenModal
        booking={generatedBooking}
        tokenCode={tokenCode}
        onClose={() => setGeneratedBooking(null)}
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
