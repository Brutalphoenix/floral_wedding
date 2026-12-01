import React, { useState } from 'react';
import { CalendarPlus, Clock, MapPin, Shirt, Sparkles } from 'lucide-react';
import { weddingConfig, WeddingEvent } from '../config/weddingConfig';
import { BotanicalDivider, BotanicalSpraySvg } from './FloralOrnaments';
import { downloadCalendarEvent } from '../utils/calendar';

interface EventsSectionProps {
  onShowToast: (message: string) => void;
}

const DAY_FILTERS = [
  { key: 'all', label: 'All Days (5)' },
  { key: 'day1', label: '11 Mar' },
  { key: 'day2', label: '12 Mar' },
  { key: 'day3', label: '13 Mar' },
  { key: 'day4', label: '14 Mar' },
] as const;

const TONE_BADGE: Record<WeddingEvent['accentTone'], string> = {
  rose: 'bg-[#F5DDE2]/80 text-[#522432] border-[#C98291]/35',
  peach: 'bg-[#F6D5C1]/80 text-[#574500] border-[#C6A46A]/35',
  sage: 'bg-[#A7B59A]/25 text-[#3A4B37] border-[#A7B59A]/50',
  gold: 'bg-[#F8E7BD]/70 text-[#574500] border-[#C6A46A]/45',
  lavender: 'bg-[#E5DDF2]/85 text-[#47386B] border-[#B4A2D8]/45',
};

export const EventsSection: React.FC<EventsSectionProps> = ({ onShowToast }) => {
  const [selectedDay, setSelectedDay] = useState<'all' | 'day1' | 'day2' | 'day3' | 'day4'>('all');

  const visibleEvents =
    selectedDay === 'all'
      ? weddingConfig.events
      : weddingConfig.events.filter((e) => e.dayKey === selectedDay);

  const handleAddToCalendar = (evt: WeddingEvent) => {
    downloadCalendarEvent({
      title: `${evt.title} — ${weddingConfig.couple.shortNames}`,
      isoStart: evt.isoStart,
      isoEnd: evt.isoEnd,
      location: `${evt.venueSpot}, ${weddingConfig.venue.name}, ${weddingConfig.venue.city}`,
      description: `${evt.description} Dress code: ${evt.attire}.`,
    });
    onShowToast(`Saved "${evt.title} (${evt.date}, ${evt.time})" to your calendar!`);
  };

  return (
    <section
      id="events"
      className="relative overflow-hidden bg-events-floral paper-texture py-16 sm:py-24"
    >
      {/* Unique Floral Background Arrangements for Events */}
      <BotanicalSpraySvg
        variant="lavender"
        className="pointer-events-none absolute -top-8 -left-10 w-52 sm:w-72 opacity-65"
      />
      <BotanicalSpraySvg
        variant="rose"
        className="pointer-events-none absolute -bottom-10 -right-8 w-52 sm:w-72 opacity-65 rotate-180"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Garland Header Artwork (Stitch Itinerary Header) */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <img
            src={weddingConfig.images.watercolorLavenderGarland}
            alt=""
            aria-hidden="true"
            className="w-60 sm:w-72 mx-auto -mb-2 watercolor-blend-garland select-none pointer-events-none"
          />
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#844F5D]">
            A Blooming Journey
          </p>
          <h2 className="font-[Playfair_Display] text-3xl sm:text-4xl lg:text-[42px] text-[#2E2728] mt-1.5">
            Wedding Events &amp; Celebrations
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#514346]">
            Join us across four days of joyful floral traditions at{' '}
            <span className="font-semibold text-[#522432]">{weddingConfig.venue.shortLocation}</span>
          </p>

          {/* Day Filter Chips */}
          <div
            role="tablist"
            aria-label="Filter wedding events by day"
            className="mt-6 flex flex-wrap items-center justify-center gap-2"
          >
            {DAY_FILTERS.map((filter) => {
              const active = selectedDay === filter.key;
              return (
                <button
                  key={filter.key}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedDay(filter.key)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.1em] transition-all cursor-pointer ${
                    active
                      ? 'bg-[#844F5D] text-[#FFF9F3] shadow-md border border-[#C6A46A]/45'
                      : 'bg-[#FFF9F3]/85 text-[#514346] hover:bg-[#F5DDE2]/70 border border-[#C6A46A]/25'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Botanical Timeline */}
        <div className="relative pl-6 sm:pl-10">
          {/* Connecting Botanical Spine */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-4 top-6 bottom-6 w-0.5 bg-gradient-to-b from-[#C98291]/60 via-[#C6A46A]/55 to-[#A7B59A]/60"
          />

          <div className="space-y-4">
            {visibleEvents.map((evt, index) => (
              <React.Fragment key={evt.id}>
                <article className="relative vellum-card-lavender rounded-2xl p-5 sm:p-7 transition-all duration-300 hover:shadow-[0_16px_40px_rgba(132,79,93,0.16)]">
                  {/* Timeline Rose Node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] sm:-left-[33px] top-7 w-6 h-6 rounded-full bg-[#FFF9F3] border-2 border-[#C98291] shadow-sm flex items-center justify-center"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-[#844F5D]" />
                  </span>

                  {/* Subtle Decorative Rose Flourish in Card Corner */}
                  <BotanicalSpraySvg
                    variant={index % 2 === 0 ? 'rose' : 'lavender'}
                    className="pointer-events-none absolute -top-6 -right-6 w-28 h-28 opacity-25 rotate-180"
                  />

                  {/* Top Row: Floral Motif Badge + Date & Time */}
                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border ${TONE_BADGE[evt.accentTone]}`}
                    >
                      <Sparkles className="w-3 h-3" />
                      {evt.floralTheme}
                    </span>

                    <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#735C00] bg-[#FFF9F3]/80 px-3 py-1 rounded-full border border-[#C6A46A]/35">
                      <Clock className="w-3.5 h-3.5 text-[#844F5D]" />
                      <span>
                        {evt.date} • {evt.time}
                      </span>
                    </div>
                  </div>

                  {/* Event Title & Description */}
                  <h3 className="relative z-10 font-[Playfair_Display] text-2xl sm:text-[26px] text-[#2E2728]">
                    {evt.title}
                  </h3>
                  <p className="relative z-10 mt-1.5 text-sm sm:text-base text-[#514346] leading-relaxed">
                    {evt.description}
                  </p>

                  {/* Optional Featured Ceremony Photo */}
                  {evt.featuredImage && (
                    <div className="relative mt-4 rounded-xl overflow-hidden h-48 sm:h-56 border border-[#C6A46A]/30 shadow-inner">
                      <img
                        src={evt.featuredImage}
                        alt={evt.featuredCaption || evt.title}
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#2E2728]/55 via-transparent to-transparent" />
                      {evt.featuredCaption && (
                        <span className="absolute bottom-2.5 left-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#FFF9F3] bg-[#2E2728]/45 backdrop-blur-md px-3 py-1 rounded-full">
                          {evt.featuredCaption}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Venue Spot + Attire Guidance + Swatches */}
                  <div className="relative z-10 mt-4 rounded-xl bg-[#FFF9F3]/75 border border-[#C6A46A]/25 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#2E2728]">
                        <MapPin className="w-4 h-4 text-[#844F5D] shrink-0" />
                        <span>{evt.venueSpot}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-[#514346]">
                        <Shirt className="w-4 h-4 text-[#C6A46A] shrink-0" />
                        <span>
                          <strong className="text-[#522432]">Attire:</strong> {evt.attire}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3">
                      <div className="flex items-center gap-1.5" aria-label="Attire color palette">
                        {evt.swatches.map((swatch) => (
                          <span
                            key={swatch.name}
                            title={swatch.name}
                            className="w-4 h-4 rounded-full border border-[#C6A46A]/45 shadow-xs"
                            style={{ backgroundColor: swatch.hex }}
                          />
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddToCalendar(evt)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#844F5D] hover:bg-[#693846] text-[#FFF9F3] text-xs font-semibold tracking-wide shadow-sm transition-all cursor-pointer active:scale-95 shrink-0"
                      >
                        <CalendarPlus className="w-3.5 h-3.5" />
                        <span>Add to Calendar</span>
                      </button>
                    </div>
                  </div>
                </article>

                {/* Floral Separator Between Event Cards */}
                {index < visibleEvents.length - 1 && (
                  <BotanicalDivider className="py-1 opacity-85" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
