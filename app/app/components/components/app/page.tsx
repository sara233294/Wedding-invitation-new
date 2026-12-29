'use client';

import { useState } from 'react';
import IntroSection from '@/components/IntroSection';
import EnvelopeOpening from '@/components/EnvelopeOpening';
import CountdownSection from '@/components/CountdownSection';
import EventDetails from '@/components/EventDetails';
import TimelineSection from '@/components/TimelineSection';
import GallerySection from '@/components/GallerySection';
import LocationSection from '@/components/LocationSection';
import RSVPSection from '@/components/RSVPSection';
import FooterSection from '@/components/FooterSection';

export default function Home() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#F8F6F1] via-[#FFFAF5] to-[#F0EAE0]">
      {/* Loading screen handled by ClientLayout */}

      {/* Intro Section */}
      <IntroSection />

      {/* Envelope Opening */}
      {!envelopeOpened && (
        <EnvelopeOpening onOpen={() => setEnvelopeOpened(true)} />
      )}

      {/* Main Content - Only shows after envelope opens */}
      {envelopeOpened && (
        <>
          <CountdownSection />
          <EventDetails />
          <TimelineSection />
          <GallerySection />
          <LocationSection />
          <RSVPSection />
          <FooterSection />
        </>
      )}
    </main>
  );
}
