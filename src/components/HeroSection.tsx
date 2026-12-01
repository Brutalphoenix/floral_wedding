import React from 'react';
import { CalendarPlus, HeartHandshake, MapPin, Sparkles, ArrowDown } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { BotanicalDivider, BotanicalSpraySvg, MonogramWreath } from './FloralOrnaments';
import { downloadCalendarEvent } from '../utils/calendar';

interface HeroSectionProps {
  onShowToast: (message: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onShowToast }) => {
  const handleSaveDate = () => {
    downloadCalendarEvent({
      title: `Wedding of ${weddingConfig.couple.shortNames}`,
      isoStart: '20270314T110000',
      isoEnd: '20270314T230000',
      location: `${weddingConfig.venue.name}, ${weddingConfig.venue.city}`,
      description: `Join us in celebrating the wedding of ${weddingConfig.couple.groom} & ${weddingConfig.couple.bride} at ${weddingConfig.venue.name}, ${weddingConfig.venue.city}.`,
    });
    onShowToast('Saved 14 March 2027 wedding reminder to your calendar!');
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-hero-floral paper-texture pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      {/* Watercolor Floral Corner Arrangements (Unique to Hero) */}
      <img
        src={weddingConfig.images.watercolorCornerRoses}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 -left-8 w-44 sm:w-64 lg:w-80 opacity-85 watercolor-blend select-none"
      />
      <img
        src={weddingConfig.images.watercolorCornerRoses}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-8 w-48 sm:w-72 lg:w-88 opacity-80 watercolor-blend rotate-180 select-none"
      />
      <BotanicalSpraySvg
        variant="hanging"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-72 sm:w-96 opacity-75"
      />
      <BotanicalSpraySvg
        variant="lavender"
        className="pointer-events-none absolute top-14 -right-6 w-40 sm:w-56 opacity-60 -rotate-90 hidden sm:block"
      />

      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Arched Botanical Wedding Portrait (Stitch Hero Showcase) */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center">
            <div className="relative w-full max-w-md lg:max-w-lg">
              {/* Soft Watercolor Halo Behind Portrait */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-t-[260px] rounded-b-[40px] bg-gradient-to-br from-[#F5DDE2]/80 via-[#E5DDF2]/55 to-[#F6D5C1]/65 blur-xl"
              />

              {/* Arched Stationery Photo Frame */}
              <div className="relative rounded-t-[240px] rounded-b-3xl overflow-hidden border-2 border-[#C6A46A]/55 shadow-[0_20px_50px_rgba(132,79,93,0.22)] bg-[#FFF9F3]">
                <div className="relative aspect-[3/4] sm:aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={weddingConfig.images.heroArchway}
                    alt={`${weddingConfig.couple.groom} and ${weddingConfig.couple.bride} standing beneath a wisteria and blush rose stone archway`}
                    className="w-full h-full object-cover object-center transition-transform duration-1000 hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#522432]/65 via-transparent to-[#FFF9F3]/10" />

                  {/* Wreath Monogram Overlay (Stitch Hero Signature) */}
                  <div className="absolute inset-x-0 bottom-5 flex flex-col items-center text-center px-4">
                    <MonogramWreath initials={weddingConfig.couple.monogram} size="md" />
                    <span className="mt-2.5 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFF9F3]/90 backdrop-blur-md border border-[#C6A46A]/45 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#522432] shadow-sm">
                      <Sparkles className="w-3 h-3 text-[#C6A46A]" />
                      {weddingConfig.wedding.theme}
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Botanical Accent Badge */}
              <div className="hidden sm:flex absolute top-8 -right-4 vellum-card rounded-2xl px-4 py-3 items-center gap-3 animate-float-botanical">
                <span className="w-9 h-9 rounded-full bg-[#E5DDF2] flex items-center justify-center text-[#522432] font-semibold text-xs border border-[#C6A46A]/40">
                  14
                </span>
                <div className="text-left">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#735C00] font-semibold">
                    Muhurtham
                  </p>
                  <p className="text-xs font-semibold text-[#2E2728]">
                    {weddingConfig.wedding.dateDisplay} • {weddingConfig.wedding.muhurthamTime}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Wedding Typography & Actions */}
          <div className="lg:col-span-6 order-2 lg:order-1 text-center lg:text-left">
            <div className="vellum-card rounded-3xl p-6 sm:p-9 lg:p-10 relative overflow-hidden">
              {/* Subtle Inner Corner Filigree */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 left-3 w-8 h-8 border-t border-l border-[#C6A46A]/50 rounded-tl-xl"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 right-3 w-8 h-8 border-b border-r border-[#C6A46A]/50 rounded-br-xl"
              />

              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#735C00]">
                {weddingConfig.couple.heroSubtitle}
              </p>

              <h1 className="font-[Playfair_Display] text-4xl sm:text-5xl lg:text-[54px] font-normal text-[#2E2728] leading-[1.12] mt-3">
                {weddingConfig.couple.groom}
                <span className="block font-[Cormorant_Garamond] italic text-3xl sm:text-4xl text-[#C98291] my-1">
                  &amp;
                </span>
                {weddingConfig.couple.bride}
              </h1>

              <BotanicalDivider className="my-5 lg:justify-start" />

              {/* Date & Venue Pill Strip */}
              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center lg:items-start xl:items-center gap-2.5 sm:gap-4 text-sm text-[#2E2728]">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5DDE2]/65 border border-[#C98291]/35 font-semibold text-[#522432]">
                  <Sparkles className="w-4 h-4 text-[#C6A46A]" />
                  {weddingConfig.wedding.dayOfWeek}, {weddingConfig.wedding.dateDisplay}
                </span>
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E5DDF2]/55 border border-[#C6A46A]/30 text-[#514346] font-medium">
                  <MapPin className="w-4 h-4 text-[#844F5D]" />
                  {weddingConfig.venue.shortLocation}
                </span>
              </div>

              <p className="mt-5 font-[Cormorant_Garamond] italic text-lg sm:text-xl text-[#514346] leading-relaxed">
                {weddingConfig.couple.invitationQuote}
              </p>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 justify-center lg:justify-start">
                <a
                  href="#rsvp"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#844F5D] hover:bg-[#693846] text-[#FFF9F3] border border-[#C6A46A]/45 shadow-[0_10px_24px_rgba(132,79,93,0.28)] text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <HeartHandshake className="w-4 h-4" />
                  <span>RSVP via WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleSaveDate}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#FFF9F3]/90 hover:bg-[#F6D5C1]/55 text-[#522432] border border-[#C6A46A]/60 shadow-sm text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] transition-all cursor-pointer"
                >
                  <CalendarPlus className="w-4 h-4 text-[#C6A46A]" />
                  <span>Save the Date</span>
                </button>
              </div>

              {/* Scroll Prompt */}
              <div className="mt-6 pt-4 border-t border-[#C6A46A]/20 flex items-center justify-center lg:justify-between text-xs text-[#514346]">
                <span className="hidden lg:inline uppercase tracking-[0.14em] text-[#51634D] font-medium">
                  Dress Code: {weddingConfig.wedding.dressCode}
                </span>
                <a
                  href="#story"
                  className="inline-flex items-center gap-1.5 text-[#844F5D] font-semibold uppercase tracking-[0.12em] hover:underline"
                >
                  <span>Discover Our Celebration</span>
                  <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
