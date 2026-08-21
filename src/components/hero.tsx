'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-16">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-bride.png')" }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
        />
        {/* Warm overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-brown-deep/80 via-brown-deep/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-brown-deep/40 via-transparent to-brown-deep/20" />
      </div>

      {/* Urgency bar - below nav, above content */}
      <motion.div
        className="relative z-10 bg-gold/90 backdrop-blur-sm"
        initial={{ y: -40 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <div className="py-2 px-4 text-center">
          <p className="font-[family-name:var(--font-inter)] text-xs tracking-wider text-brown-deep font-medium">
            NOW BOOKING FOR THE ITAHARI WEDDING SEASON &middot; LIMITED DATES AVAILABLE
          </p>
        </div>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 px-6 sm:px-10 lg:px-20 max-w-3xl flex-1 flex flex-col justify-center">
        {/* Logo mark */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-6"
        >
          <div className="flex items-center gap-3">
            <img src="/images/logo-emblem.png" alt="" className="h-12 w-12 rounded-full" />
            <div className="flex flex-col leading-none">
              <span className="font-[family-name:var(--font-inter)] text-[9px] tracking-[0.3em] uppercase text-gold-light">
                Makeup by
              </span>
              <span className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold italic text-ivory">
                Shova
              </span>
            </div>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="font-[family-name:var(--font-cormorant)] text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light text-ivory leading-[1.1] mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          Itahari&rsquo;s Dedicated{' '}
          <span className="italic font-medium">Bridal</span>
          <br />
          Makeup Artist
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="font-[family-name:var(--font-inter)] text-base sm:text-lg text-ivory/80 leading-relaxed max-w-lg mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          Hi, I&rsquo;m Shova. I ensure your bridal glow lasts from your first
          vows to the final photograph.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#booking"
            className="animate-gold-pulse inline-flex items-center justify-center px-8 py-4 bg-gold text-brown-deep font-[family-name:var(--font-inter)] text-sm font-semibold tracking-wider uppercase rounded-sm transition-all duration-300 hover:bg-gold-light hover:shadow-lg hover:shadow-gold/20 min-w-[200px]"
          >
            Check My Availability
          </a>
          <a
            href="#gallery"
            className="inline-flex items-center justify-center px-8 py-4 border border-ivory/30 text-ivory font-[family-name:var(--font-inter)] text-sm tracking-wider uppercase rounded-sm transition-all duration-300 hover:border-ivory/60 hover:bg-ivory/5"
          >
            See My Work
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-6 w-6 text-ivory/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
