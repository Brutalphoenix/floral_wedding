import React from 'react';
import { Flower2, Heart } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { BotanicalDivider, BotanicalSpraySvg, MonogramWreath } from './FloralOrnaments';

interface FooterProps {
  onReplayIntro: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayIntro }) => {
  return (
    <footer className="relative overflow-hidden bg-footer-floral paper-texture pt-16 pb-24 md:pb-16 border-t border-[#C6A46A]/35">
      {/* Lush Botanical Footer Artwork */}
      <BotanicalSpraySvg
        variant="lavender"
        className="pointer-events-none absolute -top-8 -left-8 w-44 sm:w-64 opacity-70"
      />
      <BotanicalSpraySvg
        variant="rose"
        className="pointer-events-none absolute -bottom-8 -right-8 w-48 sm:w-68 opacity-70 rotate-180"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <img
          src={weddingConfig.images.watercolorLavenderGarland}
          alt=""
          aria-hidden="true"
          className="w-56 sm:w-72 mx-auto mb-2 watercolor-blend-garland select-none pointer-events-none"
        />

        <div className="flex justify-center mb-4">
          <MonogramWreath initials={weddingConfig.couple.monogram} size="lg" />
        </div>

        <h2 className="font-[Playfair_Display] text-3xl sm:text-4xl text-[#522432]">
          {weddingConfig.couple.groom} &amp; {weddingConfig.couple.bride}
        </h2>

        <p className="mt-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#735C00]">
          {weddingConfig.wedding.dateDisplay} • {weddingConfig.venue.shortLocation}
        </p>

        <BotanicalDivider className="my-5" />

        <p className="max-w-xl mx-auto font-[Cormorant_Garamond] italic text-lg sm:text-xl text-[#2E2728] leading-relaxed">
          {weddingConfig.footer.closingMessage}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.12em]">
          <a href="#hero" className="text-[#522432] hover:text-[#844F5D] px-2 py-1">
            Home
          </a>
          <span className="text-[#C6A46A]">•</span>
          <a href="#story" className="text-[#522432] hover:text-[#844F5D] px-2 py-1">
            Story
          </a>
          <span className="text-[#C6A46A]">•</span>
          <a href="#events" className="text-[#522432] hover:text-[#844F5D] px-2 py-1">
            Events
          </a>
          <span className="text-[#C6A46A]">•</span>
          <a href="#gallery" className="text-[#522432] hover:text-[#844F5D] px-2 py-1">
            Gallery
          </a>
          <span className="text-[#C6A46A]">•</span>
          <a href="#venue" className="text-[#522432] hover:text-[#844F5D] px-2 py-1">
            Venue
          </a>
          <span className="text-[#C6A46A]">•</span>
          <a href="#rsvp" className="text-[#522432] hover:text-[#844F5D] px-2 py-1">
            RSVP
          </a>
        </div>

        <div className="mt-6">
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFF9F3]/85 hover:bg-[#FFF9F3] text-[#844F5D] border border-[#C6A46A]/45 text-xs font-semibold uppercase tracking-[0.12em] shadow-sm transition-all cursor-pointer"
          >
            <Flower2 className="w-3.5 h-3.5 text-[#C98291]" />
            <span>Replay Blooming Invitation</span>
          </button>
        </div>

        <p className="mt-7 inline-flex items-center justify-center gap-1.5 text-xs text-[#514346]">
          <span>Crafted with</span>
          <Heart className="w-3.5 h-3.5 text-[#844F5D] fill-[#C98291]" />
          <span>for {weddingConfig.couple.shortNames}</span>
        </p>
      </div>
    </footer>
  );
};
