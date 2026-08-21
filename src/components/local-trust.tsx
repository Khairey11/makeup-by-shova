'use client';

import { ScrollReveal } from './scroll-reveal';
import { MapPin, Clock, Shield } from 'lucide-react';

export function LocalTrust() {
  return (
    <section className="py-20 sm:py-28 px-6 sm:px-10 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="font-[family-name:var(--font-inter)] text-xs tracking-[0.3em] uppercase text-gold mb-4">
              Why Itahari Brides Choose Me
            </p>
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl lg:text-5xl font-light text-brown-deep">
              Proudly Exclusively Serving <span className="italic">Itahari</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          <ScrollReveal delay={0.1} direction="up">
            <div className="text-center p-8 rounded-lg border border-gold/10 bg-white/50 hover:border-gold/30 transition-colors duration-500">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold/10 mb-6">
                <MapPin className="h-6 w-6 text-gold" />
              </div>
              <h3 className="font-[family-name:var(--font-cormorant)] text-xl font-medium text-brown-deep mb-3">
                100% Punctual, Always
              </h3>
              <p className="font-[family-name:var(--font-inter)] text-sm text-brown-muted leading-relaxed">
                I am based right here in Itahari. No travel delays, no traffic excuses.
                I arrive early, relaxed, and fully focused on making you look stunning.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2} direction="up">
            <div className="text-center p-8 rounded-lg border border-gold/10 bg-white/50 hover:border-gold/30 transition-colors duration-500">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold/10 mb-6">
                <Clock className="h-6 w-6 text-gold" />
              </div>
              <h3 className="font-[family-name:var(--font-cormorant)] text-xl font-medium text-brown-deep mb-3">
                One Bride Per Day
              </h3>
              <p className="font-[family-name:var(--font-inter)] text-sm text-brown-muted leading-relaxed">
                I never rush between clients. When you book me, I am yours from the
                first stroke to the final send-off. No other bride gets my attention that day.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.3} direction="up">
            <div className="text-center p-8 rounded-lg border border-gold/10 bg-white/50 hover:border-gold/30 transition-colors duration-500">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold/10 mb-6">
                <Shield className="h-6 w-6 text-gold" />
              </div>
              <h3 className="font-[family-name:var(--font-cormorant)] text-xl font-medium text-brown-deep mb-3">
                Heat-Proof Guarantee
              </h3>
              <p className="font-[family-name:var(--font-inter)] text-sm text-brown-muted leading-relaxed">
                Itahari&rsquo;s heat is no match for my sweat-proof, HD airbrush base.
                Your makeup will not melt, and it will not rub off on your groom&rsquo;s outfit.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
