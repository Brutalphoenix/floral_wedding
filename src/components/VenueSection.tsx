import React, { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MapPin,
  Navigation,
  Plane,
  Sparkles,
  TrainFront,
} from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { BotanicalDivider, BotanicalSpraySvg } from './FloralOrnaments';

export const VenueSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(weddingConfig.venue.address);
    } catch {
      // Fallback no-op if clipboard API is restricted
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section
      id="venue"
      className="relative overflow-hidden bg-venue-floral paper-texture py-16 sm:py-24"
    >
      {/* Botanical Peach & Sage Illustrations for Venue */}
      <BotanicalSpraySvg
        variant="peach"
        className="pointer-events-none absolute -top-6 -right-8 w-48 sm:w-72 opacity-70 -scale-x-100"
      />
      <BotanicalSpraySvg
        variant="sage"
        className="pointer-events-none absolute -bottom-8 -left-8 w-48 sm:w-68 opacity-65"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#735C00]">
            Celebration Grounds
          </p>
          <h2 className="font-[Playfair_Display] text-3xl sm:text-4xl lg:text-[42px] text-[#2E2728] mt-1.5">
            {weddingConfig.venue.name}, Belgaum
          </h2>
          <BotanicalDivider className="my-4" />
          <p className="text-sm sm:text-base text-[#514346]">
            {weddingConfig.venue.city}
          </p>
        </div>

        {/* Top Feature Card: Palace Photo + Estate Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-10 items-stretch">
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden border border-[#C6A46A]/45 shadow-[0_18px_42px_rgba(132,79,93,0.16)] min-h-[290px] sm:min-h-[360px]">
            <img
              src={weddingConfig.images.venuePalace}
              alt={`${weddingConfig.venue.name} in ${weddingConfig.venue.city} illuminated at dusk with rose gardens`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2E2728]/80 via-[#2E2728]/20 to-transparent" />

            <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFF9F3]/90 backdrop-blur-md text-[11px] font-semibold uppercase tracking-[0.14em] text-[#735C00] border border-[#C6A46A]/45 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#C6A46A]" />
              Heritage Estate
            </span>

            <div className="absolute bottom-5 left-5 right-5 text-[#FFF9F3]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F6D5C1]">
                The Royal Venue
              </p>
              <h3 className="font-[Playfair_Display] text-2xl sm:text-3xl mt-0.5">
                {weddingConfig.venue.name}
              </h3>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#FFF9F3]/90">
                <MapPin className="w-4 h-4 text-[#F6D5C1] shrink-0" />
                <span>{weddingConfig.venue.name}, {weddingConfig.venue.city}</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 vellum-card-peach rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <BotanicalSpraySvg
              variant="rose"
              className="pointer-events-none absolute -bottom-10 -right-10 w-36 h-36 opacity-25 rotate-180"
            />

            <div className="relative z-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#735C00]">
                The Estate Story
              </p>
              <h3 className="font-[Playfair_Display] text-2xl text-[#522432] mt-1">
                {weddingConfig.venue.estateHeadline}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#514346] leading-relaxed">
                {weddingConfig.venue.estateStory}
              </p>
            </div>

            <div className="relative z-10 mt-6 grid grid-cols-3 gap-2.5">
              {weddingConfig.venue.stats.map((st) => (
                <div
                  key={st.label}
                  className="rounded-xl bg-[#FFF9F3]/85 border border-[#C6A46A]/30 p-3 text-center"
                >
                  <p className="font-[Playfair_Display] text-lg sm:text-xl font-semibold text-[#844F5D]">
                    {st.value}
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-[#514346] mt-0.5">
                    {st.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Venue Spaces Highlight Cards */}
        <div className="mb-10">
          <div className="flex items-end justify-between mb-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#735C00]">
                Spatial Journey
              </p>
              <h3 className="font-[Playfair_Display] text-2xl sm:text-3xl text-[#2E2728]">
                Gardens &amp; Pavilions
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {weddingConfig.venueSpaces.map((space) => (
              <article
                key={space.id}
                className="vellum-card rounded-2xl overflow-hidden flex flex-col transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={space.image}
                    alt={space.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#844F5D]/90 text-[#FFF9F3] text-[10px] font-semibold uppercase tracking-[0.12em]">
                    {space.tag}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-[Playfair_Display] text-xl text-[#2E2728]">
                      {space.name}
                    </h4>
                    <p className="mt-1.5 text-sm text-[#514346] leading-relaxed">
                      {space.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#C6A46A]/20 flex items-center justify-between text-xs font-medium">
                    <span className="text-[#51634D]">{space.capacityOrType}</span>
                    <span className="text-[#735C00] font-semibold">{space.wing}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Location Details, Working Google Maps Link & Travel Guide */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Location & Maps Box */}
          <div className="lg:col-span-6 vellum-card rounded-3xl p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between">
            <BotanicalSpraySvg
              variant="peach"
              className="pointer-events-none absolute -top-8 -right-8 w-36 h-36 opacity-30 rotate-180"
            />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#735C00]">
                    Directions &amp; Address
                  </p>
                  <h3 className="font-[Playfair_Display] text-2xl text-[#2E2728]">
                    Find Your Way to the Garden
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFF9F3] hover:bg-[#F5DDE2]/70 text-[#522432] border border-[#C6A46A]/45 text-xs font-semibold transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#51634D]" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#844F5D]" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-2xl bg-[#FFF9F3]/85 border border-[#C6A46A]/35 p-4 sm:p-5 space-y-2">
                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 rounded-full bg-[#F6D5C1]/70 flex items-center justify-center text-[#844F5D] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-[Playfair_Display] text-lg font-semibold text-[#522432]">
                      {weddingConfig.venue.name}, {weddingConfig.venue.city}
                    </p>
                    <p className="text-sm text-[#514346] mt-0.5">
                      {weddingConfig.venue.address}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-[#51634D] pt-2 border-t border-dashed border-[#C6A46A]/30">
                  {weddingConfig.venue.hospitalityNote}
                </p>
              </div>
            </div>

            <div className="relative z-10 mt-6">
              <a
                href={weddingConfig.venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#844F5D] hover:bg-[#693846] text-[#FFF9F3] border border-[#C6A46A]/45 shadow-md text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] transition-all hover:scale-[1.01]"
              >
                <Navigation className="w-4 h-4" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-85" />
              </a>
            </div>
          </div>

          {/* Travel & Arrival Logistics */}
          <div className="lg:col-span-6 vellum-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#51634D]">
                Guest Logistics
              </p>
              <h3 className="font-[Playfair_Display] text-2xl text-[#2E2728] mt-0.5">
                Travel &amp; Arrival Guide
              </h3>
              <p className="mt-1.5 text-sm text-[#514346]">
                Belgaum (Belagavi) is easily reachable by air, rail, and scenic highway corridors.
              </p>

              <div className="mt-5 space-y-3">
                {weddingConfig.venue.travel.map((tr, idx) => (
                  <div
                    key={tr.mode}
                    className="rounded-2xl bg-[#FFF9F3]/85 border border-[#C6A46A]/30 p-4 flex items-start gap-3.5"
                  >
                    <span className="w-10 h-10 rounded-full bg-[#E5DDF2]/80 flex items-center justify-center text-[#522432] shrink-0">
                      {idx === 0 ? (
                        <Plane className="w-5 h-5" />
                      ) : (
                        <TrainFront className="w-5 h-5" />
                      )}
                    </span>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-[Playfair_Display] text-base sm:text-lg font-semibold text-[#2E2728]">
                          {tr.mode}
                        </h4>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#A7B59A]/25 text-[#3A4B37] text-[11px] font-semibold">
                          {tr.duration}
                        </span>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm text-[#514346] leading-relaxed">
                        {tr.details}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
