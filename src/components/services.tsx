'use client';

import { ScrollReveal } from './scroll-reveal';
import { Check } from 'lucide-react';

const packages = [
  {
    name: 'The Engagement Glow',
    price: 'NPR 3,500',
    description: 'Perfect for your pre-wedding events.',
    popular: false,
    features: [
      'Flawless glowing skin prep',
      'Soft, romantic eye makeup',
      'Bold lip color of your choice',
      'Hair styling (curls or straightening)',
    ],
  },
  {
    name: 'The Itahari Bride',
    price: 'NPR 8,500',
    description: 'My signature bridal package. Everything you need for the big day.',
    popular: true,
    features: [
      'HD Airbrush Foundation (sweat-proof & tear-proof)',
      'Eye makeup with premium nude/shimmer palette',
      'False eyelash application',
      'Saree / Daura-pati draping',
      'Complimentary touch-up powder kit',
    ],
  },
  {
    name: 'The Complete Shova Experience',
    price: 'NPR 15,000',
    description: 'Bridal, engagement, and trial — all covered.',
    popular: false,
    features: [
      'Everything in The Itahari Bride',
      'Full engagement look (separate day)',
      '1-hour pre-wedding trial session',
      'Priority date selection',
      'Touch-up visit on wedding day',
    ],
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 px-6 sm:px-10 lg:px-20 bg-cream">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="font-[family-name:var(--font-inter)] text-xs tracking-[0.3em] uppercase text-gold mb-4">
              No Hidden Fees, No Surprises
            </p>
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl lg:text-5xl font-light text-brown-deep mb-4">
              Choose Your <span className="italic">Bridal Package</span>
            </h2>
            <p className="font-[family-name:var(--font-inter)] text-sm text-brown-muted max-w-md mx-auto leading-relaxed">
              Every package includes my full attention. I only take one bride per day to ensure the highest quality.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {packages.map((pkg, i) => (
            <ScrollReveal key={pkg.name} delay={i * 0.15} direction="up">
              <div
                className={`relative p-8 rounded-lg border transition-all duration-500 h-full flex flex-col ${
                  pkg.popular
                    ? 'bg-white border-gold shadow-lg shadow-gold/10 scale-[1.02]'
                    : 'bg-white/50 border-gold/10 hover:border-gold/30'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-gold text-brown-deep font-[family-name:var(--font-inter)] text-[10px] tracking-widest uppercase px-4 py-1 rounded-full font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-medium text-brown-deep mb-2">
                  {pkg.name}
                </h3>
                <p className="font-[family-name:var(--font-inter)] text-sm text-brown-muted mb-6 leading-relaxed">
                  {pkg.description}
                </p>

                <div className="mb-6 pb-6 border-b border-gold/10">
                  <span className="font-[family-name:var(--font-cormorant)] text-3xl font-light text-brown-deep">
                    {pkg.price}
                  </span>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="h-4 w-4 text-gold mt-0.5 shrink-0" />
                      <span className="font-[family-name:var(--font-inter)] text-sm text-brown-soft leading-relaxed">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#booking"
                  className={`block text-center py-3.5 rounded-sm font-[family-name:var(--font-inter)] text-sm tracking-wider uppercase transition-all duration-300 min-h-[48px] leading-[48px] ${
                    pkg.popular
                      ? 'bg-gold text-brown-deep font-semibold hover:bg-gold-light'
                      : 'border border-brown-deep/20 text-brown-deep hover:border-gold hover:text-gold'
                  }`}
                >
                  Hold My Date
                </a>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
