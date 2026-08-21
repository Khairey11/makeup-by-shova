'use client';

import { Navigation } from '@/components/navigation';
import { Hero } from '@/components/hero';
import { TrustBar } from '@/components/trust-bar';
import { LocalTrust } from '@/components/local-trust';
import { Services } from '@/components/services';
import { Gallery } from '@/components/gallery';
import { About } from '@/components/about';
import { Booking } from '@/components/booking';
import { Footer } from '@/components/footer';
import { WhatsAppButton, MobileStickyCTA } from '@/components/whatsapp-button';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <LocalTrust />
        <div className="gold-divider" />
        <Services />
        <Gallery />
        <About />
        <div className="gold-divider" />
        <Booking />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileStickyCTA />
      {/* Extra bottom padding on mobile for sticky CTA */}
      <div className="h-16 sm:hidden" />
    </div>
  );
}