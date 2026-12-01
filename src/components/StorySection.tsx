import React from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { BotanicalDivider, BotanicalSpraySvg } from './FloralOrnaments';

export const StorySection: React.FC = () => {
  return (
    <section
      id="story"
      className="relative overflow-hidden bg-story-floral paper-texture py-16 sm:py-24"
    >
      {/* Distinct Corner Arrangements: Top-Right & Bottom-Left Rose & Sage Sprays */}
      <img
        src={weddingConfig.images.watercolorCornerRoses}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 w-48 sm:w-68 lg:w-80 opacity-80 watercolor-blend scale-x-[-1] select-none"
      />
      <BotanicalSpraySvg
        variant="sage"
        className="pointer-events-none absolute -bottom-8 -left-6 w-48 sm:w-64 opacity-70"
      />
      <BotanicalSpraySvg
        variant="rose"
        className="pointer-events-none absolute top-1/2 -left-12 w-36 sm:w-48 opacity-45 rotate-45 hidden md:block"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#51634D]">
            With Heavenly Blessings
          </p>
          <h2 className="font-[Playfair_Display] text-3xl sm:text-4xl lg:text-[42px] text-[#2E2728] mt-2">
            {weddingConfig.story.heading}
          </h2>
          <BotanicalDivider className="my-4" />
          <p className="text-sm sm:text-base text-[#514346] leading-relaxed">
            {weddingConfig.story.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Couple Botanical Garden Portrait */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#F5DDE2]/70 via-[#A7B59A]/30 to-[#E5DDF2]/60 blur-lg"
              />
              <div className="relative vellum-card rounded-3xl p-3 sm:p-4">
                <div className="relative rounded-2xl overflow-hidden aspect-square">
                  <img
                    src={weddingConfig.images.coupleGarden}
                    alt="Vihaan and Kavya smiling together amidst lavender and blush English roses"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2E2728]/45 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 bg-[#FFF9F3]/90 backdrop-blur-md rounded-xl px-4 py-2.5 border border-[#C6A46A]/40 flex items-center justify-between">
                    <div>
                      <p className="font-[Playfair_Display] text-sm font-semibold text-[#522432]">
                        {weddingConfig.couple.families}
                      </p>
                      <p className="text-[11px] text-[#51634D]">
                        Warmly welcome you to {weddingConfig.venue.shortLocation}
                      </p>
                    </div>
                    <Heart className="w-4 h-4 text-[#C98291] fill-[#F5DDE2] shrink-0" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Story Chapters & Heirloom Note */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            {weddingConfig.story.milestones.map((item, idx) => (
              <article
                key={item.year}
                className="vellum-card rounded-2xl p-5 sm:p-6 transition-transform duration-300 hover:-translate-y-0.5 relative overflow-hidden"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#F5DDE2]/80 border border-[#C6A46A]/45 flex items-center justify-center text-[#844F5D] font-[Playfair_Display] font-semibold text-sm shrink-0">
                    0{idx + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E5DDF2]/75 text-[#522432] text-[11px] font-semibold uppercase tracking-[0.12em]">
                        <Sparkles className="w-3 h-3 text-[#C6A46A]" />
                        {item.year}
                      </span>
                    </div>
                    <h3 className="font-[Playfair_Display] text-lg sm:text-xl text-[#2E2728]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base text-[#514346] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}

            {/* Heirloom Family Blessing Quote Box (from Stitch home/code.html) */}
            <div className="rounded-2xl bg-[#FFF9F3]/85 border border-[#C6A46A]/40 p-5 sm:p-6 text-center shadow-sm">
              <p className="font-[Cormorant_Garamond] italic text-lg sm:text-xl text-[#522432] leading-relaxed">
                “Together with our parents and loved ones, we invite you to share our joy, laughter, and lifelong vows beneath the fragrant wisteria bower.”
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#735C00]">
                — {weddingConfig.couple.shortNames} —
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
