'use client';

import { ScrollReveal } from './scroll-reveal';

const venues = [
  'Grand Hotel Itahari',
  'Sunsari Party Palace',
  'Itahari Banquet Hall',
  'Hotel Nirvana',
  'Green Valley Resort',
  'Royal Garden',
];

export function TrustBar() {
  return (
    <ScrollReveal>
      <section className="py-6 bg-cream overflow-hidden">
        <div className="flex whitespace-nowrap animate-scroll-left">
          {[...venues, ...venues].map((venue, i) => (
            <div
              key={i}
              className="flex items-center gap-3 mx-8 shrink-0"
            >
              <span className="h-1 w-1 rounded-full bg-gold" />
              <span className="font-[family-name:var(--font-inter)] text-xs tracking-widest uppercase text-brown-muted">
                {venue}
              </span>
            </div>
          ))}
        </div>
      </section>
    </ScrollReveal>
  );
}
