'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/9779805352231?text=Hi%20Shova%2C%20I%20found%20your%20website%20and%20want%20to%20check%20if%20you%20are%20available%20for%20my%20wedding%20date%20in%20Itahari."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-[#25D366] text-white px-5 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 group"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, duration: 0.5, type: 'spring' }}
    >
      <MessageCircle className="h-5 w-5" />
      <span className="font-[family-name:var(--font-inter)] text-sm font-medium hidden sm:inline">
        Chat on WhatsApp
      </span>
    </motion.a>
  );
}

export function MobileStickyCTA() {
  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 z-30 bg-ivory/95 backdrop-blur-md border-t border-gold/20 p-3 sm:hidden"
      initial={{ y: 80 }}
      animate={{ y: 0 }}
      transition={{ delay: 1.5, duration: 0.5 }}
    >
      <a
        href="#booking"
        className="block w-full py-3.5 bg-gold text-brown-deep font-[family-name:var(--font-inter)] text-sm font-semibold tracking-wider uppercase text-center rounded-lg animate-gold-pulse"
      >
        Book Your Date
      </a>
    </motion.div>
  );
}
