'use client';

import { useState } from 'react';
import { ScrollReveal } from './scroll-reveal';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const galleryItems = [
  {
    src: '/images/gallery-1.png',
    alt: 'Nepali bride in traditional red saree with gold jewelry and bridal makeup by Shova',
    name: 'Srijana',
    venue: 'Grand Hotel, Itahari',
    look: 'Traditional Red',
  },
  {
    src: '/images/gallery-2.png',
    alt: 'Nepali bride in pastel lehenga with soft glam bridal makeup by Shova',
    name: 'Anjali',
    venue: 'Sunsari Party Palace',
    look: 'Modern Soft Glam',
  },
  {
    src: '/images/gallery-3.png',
    alt: 'Close-up of Nepali bride eye makeup with winged liner and gold eyeshadow by Shova',
    name: 'Makeup Detail',
    venue: 'Studio, Itahari',
    look: 'Eye Artistry',
  },
  {
    src: '/images/gallery-4.png',
    alt: 'Nepali bride with dewy natural bridal makeup and marigold flowers by Shova',
    name: 'Priya',
    venue: 'Green Valley Resort',
    look: 'Dewy Natural',
  },
  {
    src: '/images/gallery-5.png',
    alt: 'Nepali bride in maroon gold outfit with dramatic traditional makeup by Shova',
    name: 'Ritu',
    venue: 'Itahari Banquet Hall',
    look: 'Traditional Glam',
  },
  {
    src: '/images/gallery-6.png',
    alt: 'Close-up of flawless airbrush base and contour on Nepali bride by Shova',
    name: 'Makeup Detail',
    venue: 'Studio, Itahari',
    look: 'Flawless Base',
  },
];

export function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-20 sm:py-28 px-6 sm:px-10 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="font-[family-name:var(--font-inter)] text-xs tracking-[0.3em] uppercase text-gold mb-4">
              Real Brides, Real Results
            </p>
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl lg:text-5xl font-light text-brown-deep">
              My <span className="italic">Bridal Work</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
          {galleryItems.map((item, i) => (
            <ScrollReveal key={i} delay={i * 0.1} direction="up">
              <button
                onClick={() => setSelected(i)}
                className="group relative aspect-[3/4] overflow-hidden rounded-lg cursor-pointer block w-full"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="gallery-item w-full h-full object-cover"
                  loading="lazy"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brown-deep/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4 sm:p-6">
                  <p className="font-[family-name:var(--font-cormorant)] text-lg text-ivory italic">
                    {item.name}
                  </p>
                  <p className="font-[family-name:var(--font-inter)] text-[11px] text-ivory/70 tracking-wider">
                    {item.venue} &middot; {item.look}
                  </p>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brown-deep/95 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <button
              className="absolute top-6 right-6 text-ivory/60 hover:text-ivory transition-colors z-10"
              onClick={() => setSelected(null)}
              aria-label="Close"
            >
              <X className="h-8 w-8" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-2xl w-full max-h-[85vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={galleryItems[selected].src}
                alt={galleryItems[selected].alt}
                className="w-full h-full object-contain rounded-lg"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-brown-deep/80 to-transparent rounded-b-lg">
                <p className="font-[family-name:var(--font-cormorant)] text-xl text-ivory italic">
                  {galleryItems[selected].name}
                </p>
                <p className="font-[family-name:var(--font-inter)] text-xs text-ivory/70 tracking-wider">
                  {galleryItems[selected].venue} &middot;{' '}
                  {galleryItems[selected].look}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
