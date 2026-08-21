'use client';

import { LogoFull } from './logo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brown-deep border-t border-ivory/5 py-12 px-6 sm:px-10 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <LogoFull dark />
            <p className="font-[family-name:var(--font-inter)] text-xs text-ivory/40 mt-4 leading-relaxed max-w-xs">
              Itahari&rsquo;s dedicated bridal makeup artist. Flawless, heat-proof
              makeup for your once-in-a-lifetime moment.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-[family-name:var(--font-inter)] text-[10px] tracking-[0.2em] uppercase text-ivory/50 mb-4">
              Quick Links
            </h4>
            <nav className="space-y-2">
              {['Services', 'Gallery', 'About', 'Booking'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="block font-[family-name:var(--font-inter)] text-sm text-ivory/40 hover:text-gold transition-colors"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Service Area */}
          <div>
            <h4 className="font-[family-name:var(--font-inter)] text-[10px] tracking-[0.2em] uppercase text-ivory/50 mb-4">
              Service Area
            </h4>
            <p className="font-[family-name:var(--font-inter)] text-sm text-ivory/40 leading-relaxed">
              Exclusively serving brides within the Itahari metropolitan area, Nepal.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-[family-name:var(--font-inter)] text-[10px] tracking-[0.2em] uppercase text-ivory/50 mb-4">
              Get in Touch
            </h4>
            <div className="space-y-2">
              <p className="font-[family-name:var(--font-inter)] text-sm text-ivory/40">
                WhatsApp: 98XXXXXXXX
              </p>
              <p className="font-[family-name:var(--font-inter)] text-sm text-ivory/40">
                Location: Itahari, Sunsari
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="gold-divider mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-[family-name:var(--font-inter)] text-[11px] text-ivory/25">
            &copy; {currentYear} Make Up by Shova. All rights reserved.
          </p>
          <p className="font-[family-name:var(--font-inter)] text-[11px] text-ivory/25">
            Itahari, Sunsari, Nepal
          </p>
        </div>
      </div>
    </footer>
  );
}
