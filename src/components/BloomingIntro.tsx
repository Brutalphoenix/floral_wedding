import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, ArrowRight, Calendar, MapPin } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { FallingPetals } from './FallingPetals';
import { BotanicalDivider, BotanicalSpraySvg, MonogramWreath } from './FloralOrnaments';

interface BloomingIntroProps {
  onComplete: () => void;
}

interface BurstPetal {
  id: number;
  angle: number;
  distance: number;
  size: number;
  color: string;
}

export const BloomingIntro: React.FC<BloomingIntroProps> = ({ onComplete }) => {
  const [stage, setStage] = useState<'bud' | 'blooming' | 'revealed'>('bud');
  const [isExiting, setIsExiting] = useState(false);
  const triggeredRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const burstPetals: BurstPetal[] = React.useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        angle: (i * 20 + (i % 3) * 7) * (Math.PI / 180),
        distance: 105 + (i % 4) * 34,
        size: 10 + (i % 4) * 3,
        color: i % 3 === 0 ? '#F5DDE2' : i % 3 === 1 ? '#F6D5C1' : '#C98291',
      })),
    []
  );

  const handleBloom = () => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;
    setStage('blooming');

    const t1 = window.setTimeout(() => {
      setStage('revealed');
    }, 1050);

    timersRef.current.push(t1);
  };

  const handleEnterGarden = () => {
    if (isExiting) return;
    setIsExiting(true);
    const t = window.setTimeout(() => {
      onComplete();
    }, 480);
    timersRef.current.push(t);
  };

  const handleSkip = () => {
    if (isExiting) return;
    triggeredRef.current = true;
    setIsExiting(true);
    const t = window.setTimeout(() => {
      onComplete();
    }, 340);
    timersRef.current.push(t);
  };

  const isBloomed = stage === 'blooming' || stage === 'revealed';
  const isRevealed = stage === 'revealed';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="The Blooming Wedding Invitation"
      className={`fixed inset-0 z-50 overflow-y-auto overflow-x-hidden bg-[#FFF9F3] transition-opacity duration-500 ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Solid Pastel Floral Gradient & Paper Wash */}
      <div aria-hidden="true" className="fixed inset-0 bg-hero-floral paper-texture pointer-events-none" />
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-cover bg-center opacity-16 mix-blend-multiply pointer-events-none"
        style={{ backgroundImage: `url(${weddingConfig.images.coupleGarden})` }}
      />

      {/* Watercolor Floral Corner Arrangements (Seamless Multiply Blend) */}
      <img
        src={weddingConfig.images.watercolorCornerRoses}
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed -top-8 -left-8 w-44 sm:w-68 md:w-84 opacity-85 watercolor-blend select-none"
      />
      <img
        src={weddingConfig.images.watercolorLavenderGarland}
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-8 -right-6 w-52 sm:w-76 md:w-92 opacity-80 watercolor-blend-garland select-none"
      />
      <BotanicalSpraySvg
        variant="peach"
        className="pointer-events-none fixed -bottom-6 -left-6 w-40 sm:w-60 opacity-60 hidden sm:block"
      />
      <BotanicalSpraySvg
        variant="lavender"
        className="pointer-events-none fixed -top-6 -right-6 w-40 sm:w-60 opacity-55 rotate-180 hidden sm:block"
      />

      {/* Ambient Falling Petals */}
      <FallingPetals
        count={isBloomed ? 18 : 11}
        variant="opening"
        className="fixed inset-0 z-10"
      />

      {/* Top Bar with Skip Intro */}
      <div className="relative z-30 flex items-center justify-between max-w-5xl mx-auto px-4 sm:px-8 pt-4 sm:pt-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF9F3]/90 backdrop-blur-md border border-[#C6A46A]/40 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#C98291]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#844F5D]">
            {weddingConfig.couple.monogram} • {weddingConfig.wedding.dateDisplay}
          </span>
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFF9F3]/95 hover:bg-[#F5DDE2] text-[#844F5D] border border-[#C6A46A]/50 shadow-sm backdrop-blur-md text-xs font-semibold uppercase tracking-[0.12em] transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C6A46A]"
        >
          <span>Skip Intro</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Center Blooming Experience */}
      <div className="relative z-20 min-h-[calc(100vh-70px)] flex flex-col items-center justify-center px-4 sm:px-6 py-4 sm:py-6 max-w-2xl mx-auto text-center">
        {/* Eyebrow & Title */}
        <div className="transition-all duration-700">
          <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#735C00] mb-1">
            {weddingConfig.couple.eyebrow}
          </p>
          <h1 className="font-[Playfair_Display] text-2xl sm:text-4xl text-[#2E2728] leading-tight">
            {isBloomed
              ? 'Our Love Blooms Into Forever'
              : 'A Floral Garden Celebration Awaits'}
          </h1>
          <BotanicalDivider className="mt-2.5 mb-1" />
        </div>

        {/* Interactive Sculpted English Garden Rose Bud */}
        <div className="relative flex flex-col items-center justify-center">
          <button
            type="button"
            onClick={handleBloom}
            disabled={isBloomed}
            aria-label="Tap to Let Our Love Bloom"
            className={`relative flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46A] transition-all duration-700 ${
              isRevealed
                ? 'w-44 h-44 sm:w-52 sm:h-52 cursor-default'
                : 'w-60 h-60 sm:w-72 sm:h-72 cursor-pointer hover:scale-[1.03] active:scale-[0.98]'
            }`}
          >
            {/* Ambient Golden & Blush Halo */}
            <div
              className={`absolute rounded-full blur-2xl transition-all duration-1000 pointer-events-none ${
                isBloomed
                  ? 'w-52 h-52 bg-[#F5DDE2]/85 scale-110 opacity-95'
                  : 'w-40 h-40 bg-[#F6D5C1]/65 animate-pulse-halo'
              }`}
            />

            {/* Radial Petal Burst on Bloom */}
            {isBloomed &&
              burstPetals.map((bp) => {
                const tx = Math.cos(bp.angle) * bp.distance;
                const ty = Math.sin(bp.angle) * bp.distance;
                return (
                  <span
                    key={bp.id}
                    aria-hidden="true"
                    className="absolute pointer-events-none transition-all duration-1000 ease-out"
                    style={{
                      width: `${bp.size}px`,
                      height: `${bp.size * 1.35}px`,
                      borderRadius: '68% 14% 72% 28%',
                      background: bp.color,
                      opacity: isRevealed ? 0 : 0.85,
                      transform: isBloomed
                        ? `translate(${tx}px, ${ty}px) rotate(${bp.id * 35}deg) scale(1)`
                        : 'translate(0, 0) scale(0.3)',
                    }}
                  />
                );
              })}

            {/* Layered Realistic Botanical Rose SVG */}
            <svg
              viewBox="0 0 280 280"
              className="w-full h-full relative drop-shadow-[0_14px_26px_rgba(132,79,93,0.22)]"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <radialGradient id="roseOuterPetal" cx="48%" cy="26%" r="74%">
                  <stop offset="0%" stopColor="#FFF9F3" />
                  <stop offset="40%" stopColor="#F5DDE2" />
                  <stop offset="78%" stopColor="#D392A0" />
                  <stop offset="100%" stopColor="#9D5D6D" />
                </radialGradient>
                <radialGradient id="roseMidPetal" cx="50%" cy="25%" r="72%">
                  <stop offset="0%" stopColor="#FFF4EE" />
                  <stop offset="35%" stopColor="#F6D5C1" />
                  <stop offset="75%" stopColor="#D891A1" />
                  <stop offset="100%" stopColor="#844F5D" />
                </radialGradient>
                <radialGradient id="roseInnerPetal" cx="50%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#FDEBF0" />
                  <stop offset="52%" stopColor="#C98291" />
                  <stop offset="100%" stopColor="#723D4B" />
                </radialGradient>
                <radialGradient id="goldenStamen" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFF8DF" />
                  <stop offset="50%" stopColor="#ECCB80" />
                  <stop offset="100%" stopColor="#C6A46A" />
                </radialGradient>
                <linearGradient id="roseLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#B8C7AA" />
                  <stop offset="58%" stopColor="#899E7B" />
                  <stop offset="100%" stopColor="#51634D" />
                </linearGradient>
              </defs>

              {/* Stem & Botanical Leaves */}
              <g
                className="transition-all duration-1000 ease-out"
                style={{
                  transformOrigin: '140px 210px',
                  transform: isBloomed ? 'translateY(8px) scale(0.95)' : 'translateY(0px)',
                }}
              >
                <path
                  d="M140 175 C139 205, 138 238, 136 268"
                  stroke="#51634D"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <path
                  d="M138 205 C106 196, 74 182, 50 156 C82 152, 114 168, 137 196 Z"
                  fill="url(#roseLeaf)"
                />
                <path
                  d="M139 205 C171 196, 203 182, 227 156 C195 152, 163 168, 140 196 Z"
                  fill="url(#roseLeaf)"
                />
                <path d="M131 196 C106 180, 80 168, 59 158" stroke="#E8F0E2" strokeWidth="1" opacity="0.6" />
                <path d="M146 196 C171 180, 197 168, 218 158" stroke="#E8F0E2" strokeWidth="1" opacity="0.6" />
              </g>

              {/* Green Calyx Sepals (Fold Back as Rose Opens) */}
              <g>
                <path
                  d="M140 184 C114 170, 100 142, 105 116 C120 134, 132 154, 140 184 Z"
                  fill="#6E8264"
                  className="transition-all duration-1000 ease-out"
                  style={{
                    transformOrigin: '140px 176px',
                    transform: isBloomed ? 'rotate(-42deg) translate(-10px, 12px)' : 'rotate(0deg)',
                  }}
                />
                <path
                  d="M140 184 C166 170, 180 142, 175 116 C160 134, 148 154, 140 184 Z"
                  fill="#6E8264"
                  className="transition-all duration-1000 ease-out"
                  style={{
                    transformOrigin: '140px 176px',
                    transform: isBloomed ? 'rotate(42deg) translate(10px, 12px)' : 'rotate(0deg)',
                  }}
                />
                <path
                  d="M140 186 C126 170, 126 140, 140 118 C154 140, 154 170, 140 186 Z"
                  fill="#51634D"
                  className="transition-all duration-1000 ease-out"
                  style={{
                    transformOrigin: '140px 176px',
                    transform: isBloomed ? 'scaleY(0.75) translateY(14px)' : 'scaleY(1)',
                  }}
                />
              </g>

              {/* Tier 1: 8 Broad Guard Rose Petals (Cupped into Bud -> Unfurled into Lush Rose) */}
              <g>
                {[
                  { aClosed: -14, aOpen: -150, d: 30, delay: '60ms' },
                  { aClosed: 14, aOpen: 150, d: 30, delay: '80ms' },
                  { aClosed: -9, aOpen: -102, d: 34, delay: '120ms' },
                  { aClosed: 9, aOpen: 102, d: 34, delay: '140ms' },
                  { aClosed: -5, aOpen: -52, d: 36, delay: '170ms' },
                  { aClosed: 5, aOpen: 52, d: 36, delay: '190ms' },
                  { aClosed: 0, aOpen: 0, d: 38, delay: '220ms' },
                  { aClosed: 0, aOpen: 180, d: 28, delay: '150ms' },
                ].map((p, idx) => (
                  <g
                    key={`t1-${idx}`}
                    className="transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      transformOrigin: '140px 136px',
                      transitionDelay: p.delay,
                      transform: isBloomed
                        ? `rotate(${p.aOpen}deg) translateY(-${p.d}px) scale(1.12)`
                        : `rotate(${p.aClosed}deg) translateY(0px) scale(0.84)`,
                    }}
                  >
                    <path
                      d="M140 166 C94 156, 82 104, 108 68 C126 48, 154 48, 172 68 C198 104, 186 156, 140 166 Z"
                      fill="url(#roseOuterPetal)"
                      stroke="#FFF9F3"
                      strokeOpacity="0.62"
                      strokeWidth="1.1"
                    />
                  </g>
                ))}
              </g>

              {/* Tier 2: 6 Overlapping Middle Ruffled Rose Petals */}
              <g>
                {[
                  { aClosed: -8, aOpen: -120, d: 22, delay: '240ms' },
                  { aClosed: 8, aOpen: 120, d: 22, delay: '260ms' },
                  { aClosed: -4, aOpen: -62, d: 24, delay: '300ms' },
                  { aClosed: 4, aOpen: 62, d: 24, delay: '320ms' },
                  { aClosed: 0, aOpen: -16, d: 22, delay: '350ms' },
                  { aClosed: 0, aOpen: 16, d: 22, delay: '370ms' },
                ].map((p, idx) => (
                  <g
                    key={`t2-${idx}`}
                    className="transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      transformOrigin: '140px 132px',
                      transitionDelay: p.delay,
                      transform: isBloomed
                        ? `rotate(${p.aOpen}deg) translateY(-${p.d}px) scale(1.05)`
                        : `rotate(${p.aClosed}deg) translateY(2px) scale(0.76)`,
                    }}
                  >
                    <path
                      d="M140 156 C102 146, 94 102, 114 74 C128 58, 152 58, 166 74 C186 102, 178 146, 140 156 Z"
                      fill="url(#roseMidPetal)"
                      stroke="#FFF9F3"
                      strokeOpacity="0.68"
                      strokeWidth="1"
                    />
                  </g>
                ))}
              </g>

              {/* Tier 3: Tightly Furled Rosebud Heart */}
              <g
                className="transition-all duration-1000 ease-out"
                style={{
                  transformOrigin: '140px 128px',
                  transitionDelay: '340ms',
                  transform: isBloomed ? 'scale(1.12)' : 'scale(1)',
                }}
              >
                <path
                  d="M140 154 C112 140, 112 92, 138 72 C152 84, 154 130, 140 154 Z"
                  fill="url(#roseInnerPetal)"
                  className="transition-all duration-900 ease-out"
                  style={{
                    transformOrigin: '140px 140px',
                    transform: isBloomed ? 'rotate(-40deg) translate(-10px, -6px)' : 'rotate(-6deg)',
                  }}
                />
                <path
                  d="M140 154 C168 140, 168 92, 142 72 C128 84, 126 130, 140 154 Z"
                  fill="url(#roseInnerPetal)"
                  className="transition-all duration-900 ease-out"
                  style={{
                    transformOrigin: '140px 140px',
                    transform: isBloomed ? 'rotate(40deg) translate(10px, -6px)' : 'rotate(6deg)',
                  }}
                />
                <ellipse
                  cx="140"
                  cy="116"
                  rx="18"
                  ry="25"
                  fill="url(#roseMidPetal)"
                  className="transition-all duration-700"
                  style={{
                    opacity: isBloomed ? 0 : 0.98,
                    transform: isBloomed ? 'scale(0.6)' : 'scale(1)',
                    transformOrigin: '140px 116px',
                  }}
                />
                <path
                  d="M132 108 C136 99, 148 100, 150 108 C152 117, 142 124, 133 120 C125 116, 128 102, 138 100"
                  fill="none"
                  stroke="#FFF9F3"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  opacity={isBloomed ? 0 : 0.85}
                />
              </g>

              {/* Golden Botanical Heart & Stamen Ring */}
              <g
                className="transition-all duration-1000 ease-out"
                style={{
                  transformOrigin: '140px 128px',
                  transitionDelay: '460ms',
                  opacity: isBloomed ? 1 : 0,
                  transform: isBloomed ? 'scale(1)' : 'scale(0.35)',
                }}
              >
                <circle cx="140" cy="128" r="21" fill="url(#goldenStamen)" opacity="0.95" />
                <circle cx="140" cy="128" r="9" fill="#FFF9F3" opacity="0.92" />
                {Array.from({ length: 10 }, (_, idx) => {
                  const rad = (idx * 36 * Math.PI) / 180;
                  const cx = 140 + Math.cos(rad) * 23;
                  const cy = 128 + Math.sin(rad) * 23;
                  return (
                    <g key={idx}>
                      <line
                        x1="140"
                        y1="128"
                        x2={cx}
                        y2={cy}
                        stroke="#C6A46A"
                        strokeWidth="1.1"
                        opacity="0.72"
                      />
                      <circle cx={cx} cy={cy} r="2.6" fill="#ECCB80" stroke="#844F5D" strokeWidth="0.4" />
                    </g>
                  );
                })}
              </g>
            </svg>
          </button>

          {/* Instruction Pill ("Tap to Let Our Love Bloom") */}
          {!isBloomed && (
            <button
              type="button"
              onClick={handleBloom}
              className="mt-2 inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#FFF9F3]/95 hover:bg-[#F5DDE2] text-[#522432] border border-[#C6A46A]/55 shadow-[0_8px_24px_rgba(132,79,93,0.18)] backdrop-blur-md transition-all cursor-pointer animate-bounce focus:outline-none focus:ring-2 focus:ring-[#C6A46A]"
            >
              <Sparkles className="w-4 h-4 text-[#C6A46A]" />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em]">
                Tap to Let Our Love Bloom
              </span>
              <Sparkles className="w-4 h-4 text-[#C6A46A]" />
            </button>
          )}
        </div>

        {/* Blooming Reveal Card: Couple Names & Wedding Date */}
        <div
          className={`w-full max-w-lg transition-all duration-1000 ease-out ${
            isRevealed
              ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto mt-2'
              : 'opacity-0 translate-y-6 scale-95 pointer-events-none h-0 overflow-hidden'
          }`}
        >
          <div className="vellum-card rounded-2xl p-5 sm:p-7 relative overflow-hidden">
            <div className="flex justify-center mb-2">
              <MonogramWreath initials={weddingConfig.couple.monogram} size="sm" />
            </div>

            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#735C00]">
              Together With Their Families
            </p>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#844F5D] mt-0.5">
              You Are Invited To The Wedding Of
            </p>

            <h2 className="font-[Playfair_Display] text-2xl sm:text-4xl text-[#522432] mt-2 leading-tight">
              {weddingConfig.couple.groom}
              <span className="inline-block font-[Cormorant_Garamond] italic text-xl sm:text-3xl text-[#C6A46A] mx-2">
                &amp;
              </span>
              {weddingConfig.couple.bride}
            </h2>

            <BotanicalDivider className="my-3" />

            <div className="flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-4 text-xs sm:text-sm text-[#2E2728]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#522432]">
                <Calendar className="w-4 h-4 text-[#C6A46A]" />
                {weddingConfig.wedding.dateDisplay}
              </span>
              <span className="hidden sm:inline text-[#C6A46A]">•</span>
              <span className="inline-flex items-center gap-1.5 text-[#514346]">
                <MapPin className="w-4 h-4 text-[#C98291]" />
                {weddingConfig.venue.shortLocation}
              </span>
            </div>

            <p className="mt-3 font-[Cormorant_Garamond] italic text-sm sm:text-base text-[#514346] leading-relaxed">
              {weddingConfig.couple.invitationQuote}
            </p>

            <button
              type="button"
              onClick={handleEnterGarden}
              className="mt-4 w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3 rounded-full bg-[#844F5D] hover:bg-[#693846] text-[#FFF9F3] border border-[#C6A46A]/50 shadow-[0_8px_24px_rgba(132,79,93,0.28)] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition-all cursor-pointer active:scale-[0.98]"
            >
              <span>Enter the Garden Invitation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
