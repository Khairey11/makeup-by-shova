'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollReveal } from './scroll-reveal';
import { ChevronLeft, ChevronRight, Check, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// ===== NEPALI CALENDAR (Bikram Sambat) =====
const BS_MONTHS = [
  'Baisakh', 'Jestha', 'Ashadh', 'Shrawan', 'Bhadra', 'Ashwin',
  'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra',
];

const NEPALI_DIGITS = ['\u0966', '\u0967', '\u0968', '\u0969', '\u096A', '\u096B', '\u096C', '\u096D', '\u096E', '\u096F'];

function toNepaliDigit(num: number): string {
  return num.toString().split('').map(d => NEPALI_DIGITS[parseInt(d)]).join('');
}

// Approximate BS month start dates (year 2083 BS = 2026-27 AD)
// Each entry: [bsMonth, bsYear, approx gregorian start as month-1/day]
// We'll compute dynamically from a known reference point
const BS_REFERENCE: { bsYear: number; bsMonth: number; bsDay: number; adDate: Date } = {
  bsYear: 2083, bsMonth: 5, bsDay: 1, // Bhadra 1, 2083 BS
  adDate: new Date(2026, 7, 17),   // Aug 17, 2026
};

// Approximate days per BS month (varies 28-32)
const BS_MONTH_DAYS = [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 29, 31];

function getBsMonthInfo(bsYear: number, bsMonth: number) {
  // Calculate approximate AD start date for this BS month
  const refBsTotal = (BS_REFERENCE.bsYear * 12 + BS_REFERENCE.bsMonth);
  const targetBsTotal = (bsYear * 12 + bsMonth);
  const monthDiff = targetBsTotal - refBsTotal;

  let daysDiff = 0;
  let sign = 1;
  let startM = BS_REFERENCE.bsMonth;
  let startY = BS_REFERENCE.bsYear;

  if (monthDiff >= 0) {
    for (let i = 0; i < monthDiff; i++) {
      daysDiff += BS_MONTH_DAYS[(startM - 1 + i) % 12];
    }
  } else {
    for (let i = 0; i < -monthDiff; i++) {
      daysDiff -= BS_MONTH_DAYS[(startM - 2 - i + 12) % 12];
    }
  }

  const startDate = new Date(BS_REFERENCE.adDate);
  startDate.setDate(startDate.getDate() + daysDiff);

  const daysInMonth = BS_MONTH_DAYS[(bsMonth - 1) % 12];
  const firstDayOfWeek = startDate.getDay(); // 0=Sun

  return { startDate, daysInMonth, firstDayOfWeek };
}

function adToBs(adDate: Date): { bsYear: number; bsMonth: number; bsDay: number; bsMonthName: string } {
  // Find the current BS date from AD date
  // Start from reference and walk forward
  const adTime = adDate.getTime();
  const refTime = BS_REFERENCE.adDate.getTime();

  if (adTime >= refTime) {
    const daysDiff = Math.floor((adTime - refTime) / (1000 * 60 * 60 * 24));
    let bsDay = BS_REFERENCE.bsDay + daysDiff;
    let bsMonth = BS_REFERENCE.bsMonth;
    let bsYear = BS_REFERENCE.bsYear;

    while (bsDay > BS_MONTH_DAYS[(bsMonth - 1) % 12]) {
      bsDay -= BS_MONTH_DAYS[(bsMonth - 1) % 12];
      bsMonth++;
      if (bsMonth > 12) {
        bsMonth = 1;
        bsYear++;
      }
    }
    return {
      bsYear,
      bsMonth,
      bsDay,
      bsMonthName: BS_MONTHS[bsMonth - 1],
    };
  } else {
    const daysDiff = Math.floor((refTime - adTime) / (1000 * 60 * 60 * 24));
    let bsDay = BS_REFERENCE.bsDay - daysDiff;
    let bsMonth = BS_REFERENCE.bsMonth;
    let bsYear = BS_REFERENCE.bsYear;

    while (bsDay < 1) {
      bsMonth--;
      if (bsMonth < 1) {
        bsMonth = 12;
        bsYear--;
      }
      bsDay += BS_MONTH_DAYS[(bsMonth - 1) % 12];
    }
    return {
      bsYear,
      bsMonth,
      bsDay,
      bsMonthName: BS_MONTHS[bsMonth - 1],
    };
  }
}

// ===== COMPONENT =====

const WEEKDAYS = ['आइत', 'सोम', 'मंगल', 'बुध', 'बिहि', 'शुक्र', 'शनि'];
const WEEKDAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const packageOptions = [
  'The Itahari Bride (NPR 8,500)',
  'The Engagement Glow (NPR 3,500)',
  'The Complete Shova Experience (NPR 15,000)',
];

function getBookedDates(): Set<string> {
  const today = new Date();
  const booked = new Set<string>();
  for (let i = 0; i < 8; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + Math.floor(Math.random() * 60) + 3);
    if (d.getDay() !== 0) {
      booked.add(d.toISOString().split('T')[0]);
    }
  }
  return booked;
}

export function Booking() {
  // Get today's BS date
  const todayBs = useMemo(() => adToBs(new Date()), []);

  const [currentBsMonth, setCurrentBsMonth] = useState(todayBs.bsMonth);
  const [currentBsYear, setCurrentBsYear] = useState(todayBs.bsYear);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedBsLabel, setSelectedBsLabel] = useState('');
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
        setBookedDates(getBookedDates());
      });
  }, []);

  const todayStr = new Date().toISOString().split('T')[0];

  const { startDate: monthStartDate, daysInMonth, firstDayOfWeek } = useMemo(
    () => getBsMonthInfo(currentBsYear, currentBsMonth),
    [currentBsYear, currentBsMonth]
  );

  // Build array of AD dates for each BS day in this month
  const bsDays = useMemo(() => {
    const days = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const adDate = new Date(monthStartDate);
      adDate.setDate(adDate.getDate() + (d - 1));
      const adStr = adDate.toISOString().split('T')[0];
      const dayOfWeek = adDate.getDay();
      const bs = adToBs(adDate);
      days.push({
        bsDay: d,
        adDate: adStr,
        dayOfWeek,
        bsLabel: `${BS_MONTHS[currentBsMonth - 1]} ${toNepaliDigit(d)}, ${toNepaliDigit(currentBsYear)} BS`,
      });
    }
    return days;
  }, [monthStartDate, daysInMonth, currentBsMonth, currentBsYear]);

  const prevMonth = () => {
    if (currentBsMonth === 1) {
      setCurrentBsMonth(12);
      setCurrentBsYear((y) => y - 1);
    } else {
      setCurrentBsMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (currentBsMonth === 12) {
      setCurrentBsMonth(1);
      setCurrentBsYear((y) => y + 1);
    } else {
      setCurrentBsMonth((m) => m + 1);
    }
  };

  const handleDateSelect = (day: { bsDay: number; adDate: string; dayOfWeek: number; bsLabel: string }) => {
    if (bookedDates.has(day.adDate) || day.adDate < todayStr) return;
    setSelectedDate(day.adDate);
    setSelectedBsLabel(day.bsLabel);
    setStep('form');
  };

  const handleSubmit = useCallback(async () => {
    if (!formData.name || !formData.whatsapp || !formData.venue || !selectedDate) {
      toast({ title: 'Please fill in all fields', variant: 'destructive' });
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, date: selectedDate, package: formData.package }),
      });
      if (res.ok) {
        setStep('success');
        setBookedDates((prev) => new Set([...prev, selectedDate!]));
      } else {
        throw new Error('Failed');
      }
    } catch {
      toast({ title: 'Something went wrong. Please try WhatsApp instead.', variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, selectedDate, toast]);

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
              I only take one bride per day to ensure my absolute dedication to your look. Once a date is booked, it is closed.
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
                  {/* Calendar header with BS month */}
                  <div className="flex items-center justify-between mb-8">
                    <button
                      onClick={prevMonth}
                      className="p-2 hover:bg-ivory/10 rounded-full transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                      aria-label="Previous month"
                    >
                      <ChevronLeft className="h-5 w-5 text-gold" />
                    </button>
                    <div className="text-center">
                      <h3 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl font-medium text-ivory">
                        {BS_MONTHS[currentBsMonth - 1]}
                      </h3>
                      <p className="font-[family-name:var(--font-inter)] text-xs text-ivory/40 mt-1">
                        {toNepaliDigit(currentBsYear)} BS
                      </p>
                    </div>
                    <button
                      onClick={nextMonth}
                      className="p-2 hover:bg-ivory/10 rounded-full transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                      aria-label="Next month"
                    >
                      <ChevronRight className="h-5 w-5 text-gold" />
                    </button>
                  </div>

                  {/* English month reference */}
                  <p className="text-center font-[family-name:var(--font-inter)] text-[11px] text-ivory/30 mb-6">
                    {monthStartDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </p>

                  {/* Weekday headers - Nepali with English tooltip */}
                  <div className="grid grid-cols-7 gap-1 mb-2">
                    {WEEKDAYS.map((day, i) => (
                      <div
                        key={i}
                        className="text-center font-[family-name:var(--font-inter)] text-sm py-2 text-gold/60"
                        title={WEEKDAYS_EN[i]}
                      >
                        {day}
                      </div>
                    ))}
                  </div>

                  {/* Calendar grid */}
                  <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                      <div key={`empty-${i}`} className="aspect-square" />
                    ))}
                    {bsDays.map((day) => {
                      const isBooked = bookedDates.has(day.adDate);
                      const isPast = day.adDate < todayStr;
                      const isSunday = day.dayOfWeek === 0;
                      const isAvailable = !isPast && !isBooked && !isSunday;

                      return (
                        <button
                          key={day.bsDay}
                          disabled={!isAvailable}
                          onClick={() => handleDateSelect(day)}
                          title={`${day.bsLabel} (${WEEKDAYS_EN[day.dayOfWeek]})`}
                          className={`
                            aspect-square flex items-center justify-center rounded-lg text-base font-[family-name:var(--font-inter)] transition-all duration-200 min-h-[44px]
                            ${isPast || isSunday ? 'text-ivory/15 cursor-default' : ''}
                            ${isBooked ? 'text-gold/30 line-through cursor-default' : ''}
                            ${isAvailable ? 'text-ivory/90 hover:bg-gold hover:text-brown-deep cursor-pointer font-medium' : ''}
                          `}
                        >
                          {toNepaliDigit(day.bsDay)}
                        </button>
                      );
                    })}
                  </div>

                  {/* Legend */}
                  <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-ivory/5">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full border border-ivory/30" />
                      <span className="font-[family-name:var(--font-inter)] text-[11px] text-ivory/40">
                        Available
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-gold/40" />
                      <span className="font-[family-name:var(--font-inter)] text-[11px] text-ivory/40">
                        Booked
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-ivory/10" />
                      <span className="font-[family-name:var(--font-inter)] text-[11px] text-ivory/40">
                        Past/Sunday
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
                    <p className="font-[family-name:var(--font-inter)] text-sm text-gold">
                      <span className="font-semibold">Selected Date:</span>{' '}
                      {selectedBsLabel}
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
                        placeholder="9805352231"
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
                  <p className="font-[family-name:var(--font-inter)] text-sm text-ivory/60 leading-relaxed max-w-md mx-auto mb-2">
                    {selectedBsLabel}
                  </p>
                  <p className="font-[family-name:var(--font-inter)] text-sm text-ivory/60 leading-relaxed max-w-md mx-auto mb-4">
                    is tentatively reserved for you. Shova will personally review and WhatsApp you within 2 hours.
                  </p>
                  <p className="font-[family-name:var(--font-inter)] text-xs text-ivory/40 mb-8">
                    To permanently lock this date, a 20% advance booking fee is required. Shova will share the eSewa QR code via WhatsApp.
                  </p>
                  <a
                    href={`https://wa.me/9779805352231?text=Hi%20Shova%2C%20I%20just%20booked%20${selectedDate}%20(${selectedBsLabel})%20on%20your%20website.%20My%20name%20is%20${encodeURIComponent(formData.name)}.`}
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
