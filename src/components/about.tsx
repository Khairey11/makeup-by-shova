'use client';

import { ScrollReveal } from './scroll-reveal';

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28 px-6 sm:px-10 lg:px-20 bg-cream">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <ScrollReveal direction="left">
            <div className="relative">
              <div className="aspect-[3/4] rounded-lg overflow-hidden">
                <img
                  src="/images/shova-portrait.jpg"
                  alt="Shova Ghimire - Bridal Makeup Artist in Itahari"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Decorative frame */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-gold/30 rounded-lg -z-10" />
              {/* Experience badge */}
              <div className="absolute -bottom-6 -left-6 bg-gold text-brown-deep px-6 py-4 rounded-lg shadow-lg">
                <p className="font-[family-name:var(--font-cormorant)] text-3xl font-semibold">5+</p>
                <p className="font-[family-name:var(--font-inter)] text-[10px] tracking-widest uppercase">
                  Years of
                  <br />
                  Bridal Work
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Text side */}
          <ScrollReveal direction="right">
            <div>
              <p className="font-[family-name:var(--font-inter)] text-xs tracking-[0.3em] uppercase text-gold mb-4">
                Meet Your Artist
              </p>
              <h2 className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl lg:text-5xl font-light text-brown-deep mb-8">
                Hi, I&rsquo;m <span className="italic">Shova</span>
              </h2>

              <div className="space-y-5 font-[family-name:var(--font-inter)] text-sm text-brown-soft leading-[1.8]">
                <p>
                  For over five years, I have dedicated my life to one thing: making
                  brides in Itahari feel like the most beautiful version of themselves
                  on their wedding day. Every brush stroke, every blend, every detail —
                  it all matters to me because I know this day matters to you.
                </p>
                <p>
                  I only use premium, skin-friendly products that I have tested
                  extensively in Itahari&rsquo;s climate. My HD airbrush base is
                  sweat-proof and tear-proof. Whether it is a scorching summer wedding
                  or a humid monsoon ceremony, your makeup stays flawless from the
                  mandap to the last dance.
                </p>
                <p>
                  I take only one bride per day. Not because I cannot do more, but
                  because I refuse to rush. When you sit in my chair, you get my
                  complete, undivided attention. That is my promise to every bride who
                  trusts me with their biggest day.
                </p>
              </div>

              <div className="mt-8 pt-8 border-t border-gold/10">
                <p className="font-[family-name:var(--font-cormorant)] text-lg italic text-brown-deep">
                  &ldquo;I only take one bride a day. When you book me, I am yours from
                  the first stroke to the final send-off.&rdquo;
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
