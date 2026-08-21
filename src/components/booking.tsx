'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollReveal } from './scroll-reveal';
import { ChevronLeft, ChevronRight, Check, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const packageOptions = [
  'The Itahari Bride (NPR 8,500)',
  'The Engagement Glow (NPR 3,500)',
  'The Complete Shova Experience (NPR 15,000)',
];

// Simulated booked dates for demo
function getBookedDates(): Set<string> {
  const today = new Date();
  const booked = new Set<string>();
  // Add some random booked dates in the next 2 months
  for (let i = 0; i < 8; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + Math.floor(Math.random() * 60) + 3);
    if (d.getDay() !== 0) { // Not Sunday
      booked.add(d.toISOString().split('T')[0]);
    }
  }
  return booked;
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

export function Booking() {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [bookedDates, setBookedDates] = useState<Set<string>>(new Set());
  const [step, setStep] = useState<'calendar' | 'form' | 'success'>('calendar');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    venue: '',
    package: packageOptions[0],
  });
  const { toast } = useToast();

  useEffect(() => {
    fetch('/api/bookings')
      .then((r) => r.json())
      .then((data) => {
        if (data.bookedDates) {
          setBookedDates(new Set(data.bookedDates));
        }
      })
      .catch(() => {
        // Fallback to simulated dates
        setBookedDates(getBookedDates());
      });
  }, []);

  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  const handleDateSelect = (day: number) => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    if (bookedDates.has(dateStr) || dateStr < todayStr) return;
    setSelectedDate(dateStr);
    setStep('form');
  };

  const handleSubmit = useCallback(async () => {
    if (!formData.name || !formData.whatsapp || !formData.venue || !selectedDate) {
      toast({
        title: 'Please fill in all fields',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          date: selectedDate,
          package: formData.package,
        }),
      });

      if (res.ok) {
        setStep('success');
        setBookedDates((prev) => new Set([...prev, selectedDate!]));
      } else {
        throw new Error('Failed to submit');
      }
    } catch {
      toast({
        title: 'Something went wrong. Please try WhatsApp instead.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, selectedDate, toast]);

  const selectedDateFormatted = selectedDate
    ? new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '';

  return (
    <section id="booking" className="py-20 sm:py-28 px-6 sm:px-10 lg:px-20 bg-brown-deep text-ivory">
      <div className="max-w-3xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="font-[family-name:var(--font-inter)] text-xs tracking-[0.3em] uppercase text-gold mb-4">
              Secure Your Wedding Date
            </p>
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl lg:text-5xl font-light mb-4">
              Let&rsquo;s Lock In Your <span className="italic">Big Day</span>
            </h2>
            <p className="font-[family-name:var(--font-inter)] text-sm text-ivory/60 max-w-md mx-auto leading-relaxed">
              I only take one bride per day to ensure my absolute dedication to your
              look. Once a date is booked, it is closed.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="bg-brown-soft/30 backdrop-blur-sm rounded-lg p-6 sm:p-10 border border-ivory/5">
            <AnimatePresence mode="wait">
              {step === 'calendar' && (
                <motion.div
                  key="calendar"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  {/* Calendar header */}
                  <div className="flex items-center justify-between mb-8">
                    <button
                      onClick={prevMonth}
                      className="p-2 hover:bg-ivory/5 rounded-full transition-colors"
                      aria-label="Previous month"
                    >
                      <ChevronLeft className="h-5 w-5 text-ivory/60" />
                    </button>
                    <h3 className="font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl font-medium">
                      {MONTHS[currentMonth]} {currentYear}
                    </h3>
                    <button
                      onClick={nextMonth}
                      className="p-2 hover:bg-ivory/5 rounded-full transition-colors"
                      aria-label="Next month"
                    >
                      <ChevronRight className="h-5 w-5 text-ivory/60" />
                    </button>
                  </div>

                  {/* Weekday headers */}
                  <div className="grid grid-cols-7 gap-1 mb-2">
                    {WEEKDAYS.map((day) => (
                      <div
                        key={day}
                        className="text-center font-[family-name:var(--font-inter)] text-[10px] tracking-widest uppercase text-ivory/30 py-2"
                      >
                        {day}
                      </div>
                    ))}
                  </div>

                  {/* Calendar grid */}
                  <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: firstDay }).map((_, i) => (
                      <div key={`empty-${i}`} className="aspect-square" />
                    ))}
                    {Array.from({ length: daysInMonth }).map((_, i) => {
                      const day = i + 1;
                      const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                      const isBooked = bookedDates.has(dateStr);
                      const isPast = dateStr < todayStr;
                      const isSunday = new Date(currentYear, currentMonth, day).getDay() === 0;

                      return (
                        <button
                          key={day}
                          disabled={isBooked || isPast || isSunday}
                          onClick={() => handleDateSelect(day)}
                          className={`
                            aspect-square flex items-center justify-center rounded-lg text-sm font-[family-name:var(--font-inter)] transition-all duration-200
                            ${isPast || isSunday ? 'date-past cursor-default' : ''}
                            ${isBooked ? 'date-booked cursor-default' : ''}
                            ${!isPast && !isBooked && !isSunday ? 'date-available hover:bg-gold/20' : ''}
                          `}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>

                  {/* Legend */}
                  <div className="flex items-center gap-6 mt-6 pt-6 border-t border-ivory/5">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-ivory/30" />
                      <span className="font-[family-name:var(--font-inter)] text-[11px] text-ivory/40">
                        Available
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-gold" />
                      <span className="font-[family-name:var(--font-inter)] text-[11px] text-ivory/40">
                        Booked
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 'form' && (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <button
                    onClick={() => setStep('calendar')}
                    className="font-[family-name:var(--font-inter)] text-xs text-ivory/50 hover:text-ivory/80 mb-6 transition-colors"
                  >
                    &larr; Back to calendar
                  </button>

                  <div className="bg-gold/10 border border-gold/20 rounded-lg p-4 mb-8">
                    <p className="font-[family-name:var(--font-inter)] text-xs text-gold">
                      <span className="font-semibold">Selected Date:</span>{' '}
                      {selectedDateFormatted}
                    </p>
                    <p className="font-[family-name:var(--font-inter)] text-[11px] text-ivory/40 mt-1">
                      This date is tentatively reserved for you for the next 12 hours.
                    </p>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <label className="block font-[family-name:var(--font-inter)] text-xs tracking-wider uppercase text-ivory/50 mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-ivory/5 border border-ivory/10 rounded-lg px-4 py-3 text-sm font-[family-name:var(--font-inter)] text-ivory placeholder:text-ivory/20 focus:outline-none focus:border-gold/50 transition-colors"
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div>
                      <label className="block font-[family-name:var(--font-inter)] text-xs tracking-wider uppercase text-ivory/50 mb-2">
                        WhatsApp Number
                      </label>
                      <input
                        type="tel"
                        value={formData.whatsapp}
                        onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                        className="w-full bg-ivory/5 border border-ivory/10 rounded-lg px-4 py-3 text-sm font-[family-name:var(--font-inter)] text-ivory placeholder:text-ivory/20 focus:outline-none focus:border-gold/50 transition-colors"
                        placeholder="98XXXXXXXX"
                      />
                    </div>

                    <div>
                      <label className="block font-[family-name:var(--font-inter)] text-xs tracking-wider uppercase text-ivory/50 mb-2">
                        Venue / Hall in Itahari
                      </label>
                      <input
                        type="text"
                        value={formData.venue}
                        onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                        className="w-full bg-ivory/5 border border-ivory/10 rounded-lg px-4 py-3 text-sm font-[family-name:var(--font-inter)] text-ivory placeholder:text-ivory/20 focus:outline-none focus:border-gold/50 transition-colors"
                        placeholder="e.g., Grand Hotel Itahari"
                      />
                    </div>

                    <div>
                      <label className="block font-[family-name:var(--font-inter)] text-xs tracking-wider uppercase text-ivory/50 mb-2">
                        Package
                      </label>
                      <select
                        value={formData.package}
                        onChange={(e) => setFormData({ ...formData, package: e.target.value })}
                        className="w-full bg-ivory/5 border border-ivory/10 rounded-lg px-4 py-3 text-sm font-[family-name:var(--font-inter)] text-ivory focus:outline-none focus:border-gold/50 transition-colors"
                      >
                        {packageOptions.map((pkg) => (
                          <option key={pkg} value={pkg} className="bg-brown-deep">
                            {pkg}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="w-full py-4 bg-gold text-brown-deep font-[family-name:var(--font-inter)] text-sm font-semibold tracking-wider uppercase rounded-lg hover:bg-gold-light transition-all duration-300 min-h-[48px] flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        'Request to Lock This Date'
                      )}
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 'success' && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/20 mb-6">
                    <Check className="h-8 w-8 text-gold" />
                  </div>
                  <h3 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl font-medium mb-4">
                    Date Request Received!
                  </h3>
                  <p className="font-[family-name:var(--font-inter)] text-sm text-ivory/60 leading-relaxed max-w-md mx-auto mb-4">
                    {selectedDateFormatted} is tentatively reserved for you. Shova
                    will personally review and WhatsApp you within 2 hours to confirm
                    your booking.
                  </p>
                  <p className="font-[family-name:var(--font-inter)] text-xs text-ivory/40 mb-8">
                    To permanently lock this date, a 20% advance booking fee is required.
                    Shova will share the eSewa QR code via WhatsApp.
                  </p>
                  <a
                    href={`https://wa.me/9779800000000?text=Hi%20Shova%2C%20I%20just%20booked%20${selectedDate}%20on%20your%20website.%20My%20name%20is%20${encodeURIComponent(formData.name)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-8 py-4 bg-[#25D366] text-white font-[family-name:var(--font-inter)] text-sm font-semibold tracking-wider uppercase rounded-lg hover:bg-[#1fb855] transition-colors min-h-[48px]"
                  >
                    Confirm on WhatsApp
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>

        {/* Location note */}
        <ScrollReveal delay={0.3}>
          <p className="text-center font-[family-name:var(--font-inter)] text-xs text-ivory/30 mt-10 leading-relaxed max-w-lg mx-auto">
            Proudly serving brides exclusively within the Itahari metropolitan area.
            If you are outside Itahari, please contact me for special travel inquiries.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
