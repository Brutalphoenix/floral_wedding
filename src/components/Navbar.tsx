import React, { useEffect, useState } from 'react';
import {
  Home,
  Heart,
  CalendarDays,
  Trees,
  Camera,
  MailCheck,
  Flower2,
} from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

interface NavbarProps {
  onReplayIntro: () => void;
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'story', label: 'Story', icon: Heart },
  { id: 'events', label: 'Events', icon: CalendarDays },
  { id: 'gallery', label: 'Gallery', icon: Camera },
  { id: 'venue', label: 'Venue', icon: Trees },
  { id: 'rsvp', label: 'RSVP', icon: MailCheck },
] as const;

export const Navbar: React.FC<NavbarProps> = ({ onReplayIntro }) => {
  const [activeId, setActiveId] = useState<string>('hero');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Top Glassmorphic Header (Responsive for Mobile, Tablet & Desktop) */}
      <header className="sticky top-0 z-40 w-full bg-[#FFF9F3]/85 backdrop-blur-xl border-b border-[#C6A46A]/25 shadow-[0_2px_16px_rgba(132,79,93,0.06)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Couple Monogram Brand */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46A] rounded-lg px-1"
          >
            <span className="w-9 h-9 rounded-full bg-[#F5DDE2]/75 border border-[#C6A46A]/45 flex items-center justify-center text-[#844F5D] font-[Playfair_Display] text-xs font-semibold shadow-sm group-hover:scale-105 transition-transform">
              {weddingConfig.couple.monogram}
            </span>
            <div className="flex flex-col leading-tight">
              <span className="font-[Playfair_Display] text-sm sm:text-base font-semibold text-[#522432]">
                {weddingConfig.couple.shortNames}
              </span>
              <span className="text-[10px] uppercase tracking-[0.16em] text-[#735C00]">
                {weddingConfig.wedding.dateDisplay}
              </span>
            </div>
          </a>

          {/* Desktop & Tablet Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.12em] transition-all ${
                    isActive
                      ? 'bg-[#F5DDE2]/85 text-[#522432] border border-[#C6A46A]/40 shadow-sm'
                      : 'text-[#514346] hover:text-[#844F5D] hover:bg-[#F5DDE2]/40'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Replay Blooming Intro + Quick RSVP */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onReplayIntro}
              title="Replay the Blooming Flower Intro"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FBF9F5] hover:bg-[#F5DDE2]/60 text-[#844F5D] border border-[#C6A46A]/40 text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer"
            >
              <Flower2 className="w-3.5 h-3.5 text-[#C98291]" />
              <span className="hidden sm:inline">Bloom Intro</span>
              <span className="sm:hidden">Bloom</span>
            </button>
            <a
              href="#rsvp"
              className="hidden sm:inline-flex items-center px-4 py-1.5 rounded-full bg-[#844F5D] hover:bg-[#693846] text-[#FFF9F3] text-[11px] font-semibold uppercase tracking-[0.12em] shadow-sm transition-colors"
            >
              RSVP
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Glassmorphic Navigation Bar (Inspired by Stitch mobile_tab shell) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FFF9F3]/92 backdrop-blur-xl border-t border-[#C6A46A]/25 shadow-[0_-4px_20px_rgba(132,79,93,0.08)] pb-[env(safe-area-inset-bottom,0px)]"
      >
        <div className="grid grid-cols-6 h-16 px-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 transition-colors ${
                  isActive
                    ? 'text-[#844F5D] font-semibold'
                    : 'text-[#514346] hover:text-[#844F5D]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'stroke-[2.3]' : 'stroke-[1.75]'}`} />
                <span className="text-[10px] tracking-wide">{item.label}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
};
