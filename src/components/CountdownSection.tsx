import React, { useEffect, useState } from 'react';
import { CalendarPlus, Hourglass, Heart } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { BotanicalDivider, BotanicalSpraySvg } from './FloralOrnaments';
import { downloadCalendarEvent } from '../utils/calendar';

interface CountdownSectionProps {
  onShowToast: (message: string) => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateRemaining(targetIso: string): TimeRemaining {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

export const CountdownSection: React.FC<CountdownSectionProps> = ({ onShowToast }) => {
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    calculateRemaining(weddingConfig.wedding.countdownTargetISO)
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRemaining(calculateRemaining(weddingConfig.wedding.countdownTargetISO));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const handleSaveDate = () => {
    downloadCalendarEvent({
      title: `Wedding Muhurtham — ${weddingConfig.couple.shortNames}`,
      isoStart: '20270314T110000',
      isoEnd: '20270314T143000',
      location: `${weddingConfig.venue.name}, ${weddingConfig.venue.city}`,
      description: `Sacred Wedding Ceremony of ${weddingConfig.couple.groom} & ${weddingConfig.couple.bride}.`,
    });
    onShowToast('Wedding date saved to your calendar!');
  };

  const units = [
    { label: 'Days', value: String(remaining.days) },
    { label: 'Hours', value: String(remaining.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(remaining.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(remaining.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="countdown"
      aria-label="Wedding Countdown"
      className="relative overflow-hidden bg-countdown-floral paper-texture py-16 sm:py-20"
    >
      {/* Delicate Floral Framing Around Countdown */}
      <BotanicalSpraySvg
        variant="rose"
        className="pointer-events-none absolute -top-8 -left-8 w-44 sm:w-64 opacity-70"
      />
      <BotanicalSpraySvg
        variant="peach"
        className="pointer-events-none absolute -bottom-8 -right-8 w-44 sm:w-64 opacity-70 rotate-180"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="vellum-card rounded-3xl p-6 sm:p-10 text-center relative overflow-hidden">
          {/* Botanical Gold Corner Brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3.5 left-3.5 w-7 h-7 border-t-2 border-l-2 border-[#C6A46A]/55 rounded-tl-lg"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3.5 right-3.5 w-7 h-7 border-t-2 border-r-2 border-[#C6A46A]/55 rounded-tr-lg"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3.5 left-3.5 w-7 h-7 border-b-2 border-l-2 border-[#C6A46A]/55 rounded-bl-lg"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3.5 right-3.5 w-7 h-7 border-b-2 border-r-2 border-[#C6A46A]/55 rounded-br-lg"
          />

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#A7B59A]/25 border border-[#A7B59A]/50 text-[#3A4B37] text-[11px] font-semibold uppercase tracking-[0.16em]">
            <Hourglass className="w-3.5 h-3.5" />
            <span>{weddingConfig.wedding.seasonBadge} • {weddingConfig.wedding.dateDisplay}</span>
          </div>

          <h2 className="font-[Playfair_Display] text-3xl sm:text-4xl text-[#2E2728] mt-3">
            Counting Down to Our Forever
          </h2>
          <BotanicalDivider className="my-4" />

          {remaining.isPast ? (
            <p className="font-[Cormorant_Garamond] italic text-2xl text-[#522432] py-4">
              Our wedding celebration has arrived—thank you for blossoming with us!
            </p>
          ) : (
            <div
              aria-live="polite"
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 max-w-2xl mx-auto mt-5"
            >
              {units.map((u, idx) => (
                <div
                  key={u.label}
                  className="rounded-2xl bg-[#FFF9F3]/92 border border-[#C6A46A]/40 shadow-[0_8px_22px_rgba(132,79,93,0.1)] py-4 sm:py-6 px-3 flex flex-col items-center justify-center"
                >
                  <span
                    className={`font-[Playfair_Display] text-3xl sm:text-5xl font-semibold tabular-nums ${
                      idx === 3 ? 'text-[#735C00]' : 'text-[#844F5D]'
                    }`}
                  >
                    {u.value}
                  </span>
                  <span className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#514346]">
                    {u.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="#rsvp"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#844F5D] hover:bg-[#693846] text-[#FFF9F3] text-xs font-semibold uppercase tracking-[0.12em] shadow-md transition-all"
            >
              <Heart className="w-4 h-4" />
              <span>Confirm Attendance</span>
            </a>
            <button
              type="button"
              onClick={handleSaveDate}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FFF9F3] hover:bg-[#F6D5C1]/50 text-[#522432] border border-[#C6A46A]/55 text-xs font-semibold uppercase tracking-[0.12em] shadow-sm transition-all cursor-pointer"
            >
              <CalendarPlus className="w-4 h-4 text-[#C6A46A]" />
              <span>Save the Date</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
