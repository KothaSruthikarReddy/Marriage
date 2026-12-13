import { useState } from 'react';
import { SakuraRain } from 'sakura-rain/react';
import { RoyalOpeningOverlay } from './components/RoyalOpeningOverlay';
import { HeroSection } from './components/HeroSection';
import { InvitationSection } from './components/InvitationSection';
import { TimelineSection } from './components/TimelineSection';
import { MeetCoupleSection } from './components/MeetCoupleSection';
import { CelebrateGallerySection } from './components/CelebrateGallerySection';
import { VenueAndRsvpSection } from './components/VenueAndRsvpSection';
import { FooterSection } from './components/FooterSection';

export function App() {
  const [activeLocationId, setActiveLocationId] = useState<string>('loc-1');
  const [heroOpened, setHeroOpened] = useState<boolean>(false);
  const [overlayDone, setOverlayDone] = useState<boolean>(false);

  return (
    <main className="min-h-screen w-full bg-[#F1E3D0] text-[#4a3531] overflow-x-clip">
      {!overlayDone && (
        <RoyalOpeningOverlay
          onStartOpen={() => setHeroOpened(true)}
          onComplete={() => setOverlayDone(true)}
        />
      )}
      <SakuraRain
        count={40}
        speed={0.70}
        wind={0.1}
        size={[10, 22]}
        colors={['#ee98afff', '#d3839aff', '#f294ad', '#fff1f5']}
        opacity={[0.45, 0.85]}
        zIndex={50}
      />
      <HeroSection opened={heroOpened} />
      <InvitationSection />
      <TimelineSection onSelectEventLocation={setActiveLocationId} />
      <MeetCoupleSection />
      <CelebrateGallerySection />
      <VenueAndRsvpSection
        activeLocationId={activeLocationId}
        onSelectLocation={setActiveLocationId}
      />
      <FooterSection />
    </main>
  );
}

export default App;
