import React, { useMemo } from 'react';

interface FallingPetalsProps {
  count?: number;
  variant?: 'hero' | 'opening' | 'garden' | 'subtle';
  className?: string;
}

type FlowerKind = 'blush-rose' | 'lavender-blossom' | 'peach-flower' | 'jasmine' | 'petal';

interface FallingItemSpec {
  id: number;
  kind: FlowerKind;
  leftPercent: number;
  size: number;
  duration: number;
  swayDuration: number;
  delay: number;
  driftX: number;
  opacity: number;
  petalColor: string;
  petalBorder: string;
}

const PETAL_SHADES = [
  { bg: 'linear-gradient(135deg, #FCE7EC 0%, #F5DDE2 55%, #DF9AA9 100%)', border: 'rgba(201,130,145,0.28)' },
  { bg: 'linear-gradient(135deg, #FFF5EE 0%, #F6D5C1 65%, #E7AE90 100%)', border: 'rgba(198,164,106,0.24)' },
  { bg: 'linear-gradient(135deg, #F3EEF9 0%, #E5DDF2 85%)', border: 'rgba(167,154,195,0.25)' },
];

const KIND_CYCLE: FlowerKind[] = [
  'blush-rose',
  'petal',
  'lavender-blossom',
  'peach-flower',
  'petal',
  'jasmine',
];

const FlowerSvg: React.FC<{ kind: Exclude<FlowerKind, 'petal'>; size: number }> = ({
  kind,
  size,
}) => {
  if (kind === 'blush-rose') {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="9" r="6.5" fill="#F5DDE2" />
        <circle cx="22.5" cy="14" r="6.5" fill="#F5DDE2" />
        <circle cx="20" cy="21.5" r="6.5" fill="#EEC8D0" />
        <circle cx="12" cy="21.5" r="6.5" fill="#EEC8D0" />
        <circle cx="9.5" cy="14" r="6.5" fill="#F5DDE2" />
        <circle cx="16" cy="16" r="5.5" fill="#C98291" opacity="0.72" />
        <path
          d="M13.5 14.5C14.8 12.6 18 13 18.4 15.3C18.8 17.4 16 19 14 18"
          stroke="#FFF9F3"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="16" cy="16" r="1.8" fill="#C6A46A" />
      </svg>
    );
  }

  if (kind === 'lavender-blossom') {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="16"
            cy="9"
            rx="4.2"
            ry="6.6"
            fill="#E5DDF2"
            stroke="#C3B3DF"
            strokeWidth="0.6"
            transform={`rotate(${deg} 16 16)`}
          />
        ))}
        <circle cx="16" cy="16" r="3" fill="#FFF9F3" />
        <circle cx="16" cy="16" r="1.6" fill="#C6A46A" />
      </svg>
    );
  }

  if (kind === 'peach-flower') {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx="16"
            cy="9.5"
            rx="4.4"
            ry="6.5"
            fill="#F6D5C1"
            stroke="#E5B297"
            strokeWidth="0.5"
            transform={`rotate(${deg} 16 16)`}
          />
        ))}
        <circle cx="16" cy="16" r="3.4" fill="#FFF9F3" />
        <circle cx="16" cy="16" r="1.9" fill="#C98291" opacity="0.8" />
      </svg>
    );
  }

  // White jasmine / mogra with sage leaf accent
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M22 21C25.5 21 28 23.5 27.5 26.5C24.5 26.5 22 24.5 22 21Z" fill="#A7B59A" opacity="0.9" />
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse
          key={deg}
          cx="16"
          cy="9.5"
          rx="3.6"
          ry="6.4"
          fill="#FFF9F3"
          stroke="#F5DDE2"
          strokeWidth="0.7"
          transform={`rotate(${deg} 16 16)`}
        />
      ))}
      <circle cx="16" cy="16" r="2.2" fill="#C6A46A" />
    </svg>
  );
};

export const FallingPetals: React.FC<FallingPetalsProps> = ({
  count = 16,
  variant = 'garden',
  className = '',
}) => {
  const items = useMemo<FallingItemSpec[]>(() => {
    const result: FallingItemSpec[] = [];
    for (let i = 0; i < count; i++) {
      const kind = KIND_CYCLE[i % KIND_CYCLE.length];
      const shade = PETAL_SHADES[i % PETAL_SHADES.length];
      const seed = (i * 37 + 13) % 100;
      const seed2 = (i * 53 + 29) % 100;

      // Medium speed (7.5s - 10.5s) for garden/hero/opening so blossoms drift smoothly
      const baseDuration =
        variant === 'subtle' ? 11.5 : variant === 'opening' ? 7.8 : 7.5;
      const duration = baseDuration + ((seed2 % 30) / 10);

      const isFlower = kind !== 'petal';
      const size = isFlower
        ? 18 + (seed % 9)
        : 10 + (seed % 6);

      result.push({
        id: i,
        kind,
        leftPercent: (i * (96 / count) + (seed % 6) + 2) % 97,
        size,
        duration,
        swayDuration: 3.0 + (seed % 2),
        delay: -((i * 1.15) % 10),
        driftX: (seed2 % 2 === 0 ? 1 : -1) * (18 + (seed % 26)),
        opacity: isFlower ? 0.62 + (seed % 16) / 100 : 0.68,
        petalColor: shade.bg,
        petalBorder: shade.border,
      });
    }
    return result;
  }, [count, variant]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none overflow-hidden select-none ${className}`}
    >
      {items.map((item) => {
        const animStyle = {
          left: `${item.leftPercent}%`,
          '--fall-duration': `${item.duration}s`,
          '--sway-duration': `${item.swayDuration}s`,
          '--fall-delay': `${item.delay}s`,
          '--drift-x': `${item.driftX}px`,
          '--petal-opacity': item.opacity,
        } as React.CSSProperties;

        if (item.kind === 'petal') {
          return (
            <span
              key={item.id}
              className="animate-petal-fall absolute -top-8 block"
              style={{
                ...animStyle,
                width: `${item.size}px`,
                height: `${Math.round(item.size * 1.32)}px`,
                background: item.petalColor,
                border: `1px solid ${item.petalBorder}`,
                borderRadius: '68% 12% 72% 28%',
                boxShadow: '0 2px 6px rgba(132, 79, 93, 0.12)',
              }}
            />
          );
        }

        return (
          <span
            key={item.id}
            className="animate-petal-fall absolute -top-10 block drop-shadow-[0_3px_6px_rgba(132,79,93,0.14)]"
            style={animStyle}
          >
            <FlowerSvg kind={item.kind} size={item.size} />
          </span>
        );
      })}
    </div>
  );
};
