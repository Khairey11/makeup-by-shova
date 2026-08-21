'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogoFull } from './logo';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Booking', href: '#booking' },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Desktop Nav */}
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-ivory/95 backdrop-blur-md shadow-sm border-b border-gold/10'
            : 'bg-transparent'
        }`}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="px-6 sm:px-10 lg:px-20 py-4 flex items-center justify-between">
          <a href="#hero">
            <LogoFull dark={!scrolled} />
          </a>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`font-[family-name:var(--font-inter)] text-xs tracking-wider uppercase transition-colors duration-300 hover:text-gold ${
                  scrolled ? 'text-brown-deep' : 'text-ivory/80 hover:text-ivory'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#booking"
              className={`font-[family-name:var(--font-inter)] text-xs tracking-wider uppercase px-5 py-2.5 rounded-sm transition-all duration-300 min-h-[44px] leading-[22px] flex items-center ${
                scrolled
                  ? 'bg-gold text-brown-deep hover:bg-gold-light font-semibold'
                  : 'border border-ivory/30 text-ivory hover:border-ivory/60 hover:bg-ivory/5'
              }`}
            >
              Check Availability
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className={`h-5 w-5 ${scrolled ? 'text-brown-deep' : 'text-ivory'}`} />
            ) : (
              <Menu className={`h-5 w-5 ${scrolled ? 'text-brown-deep' : 'text-ivory'}`} />
            )}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-0 z-40 bg-ivory/98 backdrop-blur-md pt-24 px-6 md:hidden"
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="font-[family-name:var(--font-inter)] text-2xl text-brown-deep py-3 border-b border-gold/10 hover:text-gold hover:pl-2 transition-all"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#booking"
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.08 }}
                className="mt-6 block w-full py-4 bg-gold text-brown-deep font-[family-name:var(--font-inter)] text-sm font-semibold tracking-wider uppercase text-center rounded-lg"
              >
                Check Availability
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
