import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { weddingConfig, GalleryItem } from '../config/weddingConfig';
import { BotanicalDivider, BotanicalSpraySvg } from './FloralOrnaments';

export const GallerySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const items = weddingConfig.gallery;

  const closeLightbox = () => setActiveIndex(null);

  const showPrev = () =>
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );

  const showNext = () =>
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, items.length]);

  const activeItem: GalleryItem | null =
    activeIndex !== null ? items[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-gallery-floral paper-texture py-16 sm:py-24"
    >
      {/* Distinct Watercolor Floral Decorative Corners */}
      <img
        src={weddingConfig.images.watercolorCornerRoses}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -left-10 w-44 sm:w-64 opacity-75 watercolor-blend select-none"
      />
      <BotanicalSpraySvg
        variant="sage"
        className="pointer-events-none absolute -bottom-8 -right-6 w-48 sm:w-64 opacity-60 rotate-180"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#735C00]">
            Blooming Memories
          </p>
          <h2 className="font-[Playfair_Display] text-3xl sm:text-4xl lg:text-[42px] text-[#2E2728] mt-1.5">
            Floral Garden Gallery
          </h2>
          <BotanicalDivider className="my-4" />
          <p className="text-sm sm:text-base text-[#514346]">
            Glimpses of our portraits, celebrations, and the botanical sanctuary awaiting us in Belgaum.
          </p>
        </div>

        {/* Responsive Floral Framed Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group text-left vellum-card rounded-2xl p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(132,79,93,0.18)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46A]"
            >
              <div className="relative rounded-xl overflow-hidden aspect-[4/4.3] border border-[#C6A46A]/35">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Soft Botanical Scrim on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#522432]/75 via-transparent to-transparent opacity-80 sm:opacity-65 group-hover:opacity-90 transition-opacity" />

                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#FFF9F3]/85 backdrop-blur-md text-[#522432] flex items-center justify-center shadow-sm opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" />
                </span>

                <div className="absolute bottom-3 left-3 right-3 text-[#FFF9F3]">
                  <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F5DDE2]">
                    {item.category}
                  </span>
                  <h3 className="font-[Playfair_Display] text-lg leading-snug">
                    {item.title}
                  </h3>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo lightbox: ${activeItem.title}`}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-[#2E2728]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-[#FFF9F3] rounded-3xl overflow-hidden border border-[#C6A46A]/55 shadow-2xl"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-[#FFF9F3]/90 hover:bg-[#F5DDE2] text-[#522432] border border-[#C6A46A]/45 flex items-center justify-center shadow-md cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-[#F5DDE2]/30 flex items-center justify-center max-h-[72vh] overflow-hidden">
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[72vh] w-full object-contain"
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FFF9F3]/90 hover:bg-[#F5DDE2] text-[#522432] border border-[#C6A46A]/45 flex items-center justify-center shadow-md cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FFF9F3]/90 hover:bg-[#F5DDE2] text-[#522432] border border-[#C6A46A]/45 flex items-center justify-center shadow-md cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 py-4 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#FFF9F3] border-t border-[#C6A46A]/25">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#844F5D]">
                  {activeItem.category}
                </p>
                <h3 className="font-[Playfair_Display] text-xl text-[#2E2728]">
                  {activeItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#514346] mt-0.5">
                  {activeItem.caption}
                </p>
              </div>
              <span className="text-xs font-semibold text-[#735C00] shrink-0">
                {activeIndex + 1} / {items.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
