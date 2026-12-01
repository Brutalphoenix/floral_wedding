import React from 'react';

export const BotanicalDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div aria-hidden="true" className={`flex items-center justify-center gap-3 ${className}`}>
    <span className="h-px w-14 sm:w-24 bg-gradient-to-r from-transparent via-[#C6A46A]/70 to-[#C98291]/60" />
    <svg
      viewBox="0 0 64 24"
      className="w-12 h-5 text-[#C6A46A] shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M32 12C27 6 20 5 14 8C19 13 25 14 32 12Z"
        fill="#A7B59A"
        fillOpacity="0.65"
        stroke="#51634D"
        strokeWidth="0.9"
      />
      <path
        d="M32 12C37 6 44 5 50 8C45 13 39 14 32 12Z"
        fill="#A7B59A"
        fillOpacity="0.65"
        stroke="#51634D"
        strokeWidth="0.9"
      />
      <path
        d="M32 4L36.5 12L32 20L27.5 12L32 4Z"
        fill="#F5DDE2"
        stroke="#C6A46A"
        strokeWidth="1.2"
      />
      <circle cx="32" cy="12" r="2.2" fill="#C98291" />
    </svg>
    <span className="h-px w-14 sm:w-24 bg-gradient-to-l from-transparent via-[#C6A46A]/70 to-[#C98291]/60" />
  </div>
);

export const MonogramWreath: React.FC<{ initials?: string; size?: 'sm' | 'md' | 'lg' }> = ({
  initials = 'V & K',
  size = 'md',
}) => {
  const dims =
    size === 'lg'
      ? 'w-20 h-20 text-lg'
      : size === 'sm'
        ? 'w-12 h-12 text-xs'
        : 'w-16 h-16 text-base';

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full bg-[#FFF9F3]/90 backdrop-blur-md shadow-[0_6px_20px_rgba(132,79,93,0.16)] border border-[#C6A46A]/45 ${dims}`}
    >
      <svg
        viewBox="0 0 100 100"
        className="w-[84%] h-[84%] text-[#C6A46A]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M50 10C29 12 14 29 14 51C14 72 30 88 50 90"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M50 10C71 12 86 29 86 51C86 72 70 88 50 90"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Delicate Botanical Leaves along Wreath */}
        <path d="M18 36C12 31 13 24 18 22C22 27 21 33 18 36Z" fill="#A7B59A" opacity="0.85" />
        <path d="M14 54C8 51 8 44 13 41C17 45 17 51 14 54Z" fill="#A7B59A" opacity="0.75" />
        <path d="M82 36C88 31 87 24 82 22C78 27 79 33 82 36Z" fill="#A7B59A" opacity="0.85" />
        <path d="M86 54C92 51 92 44 87 41C83 45 83 51 86 54Z" fill="#A7B59A" opacity="0.75" />
        <circle cx="50" cy="10" r="2.8" fill="#C98291" />
        <circle cx="50" cy="90" r="2.8" fill="#C6A46A" />
      </svg>
      <span className="absolute font-[Playfair_Display] font-semibold tracking-wider text-[#844F5D]">
        {initials}
      </span>
    </div>
  );
};

/**
 * Fine-art botanical SVG sprays layered alongside watercolor image corners
 * so every section receives a unique floral arrangement.
 */
export const BotanicalSpraySvg: React.FC<{
  variant: 'rose' | 'lavender' | 'peach' | 'sage' | 'hanging';
  className?: string;
}> = ({ variant, className = '' }) => {
  if (variant === 'hanging') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 320 96"
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M10 10C65 44 118 46 160 16C202 46 255 44 310 10"
          stroke="#A7B59A"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M52 28C50 48 44 64 38 76M108 32C112 52 106 70 100 84M212 32C208 52 214 70 220 84M268 28C270 48 276 64 282 76"
          stroke="#A7B59A"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.75"
        />
        {/* Wisteria & Rose Clusters */}
        {[
          { cx: 50, cy: 36, r: 7, fill: '#E5DDF2' },
          { cx: 45, cy: 49, r: 6, fill: '#E5DDF2' },
          { cx: 41, cy: 61, r: 5, fill: '#F5DDE2' },
          { cx: 108, cy: 40, r: 7.5, fill: '#F5DDE2' },
          { cx: 105, cy: 54, r: 6.5, fill: '#C98291', op: 0.7 },
          { cx: 102, cy: 68, r: 4.5, fill: '#F6D5C1' },
          { cx: 160, cy: 17, r: 8, fill: '#F5DDE2' },
          { cx: 160, cy: 17, r: 4, fill: '#C98291', op: 0.8 },
          { cx: 212, cy: 40, r: 7.5, fill: '#F5DDE2' },
          { cx: 215, cy: 54, r: 6.5, fill: '#E5DDF2' },
          { cx: 218, cy: 68, r: 4.5, fill: '#F6D5C1' },
          { cx: 270, cy: 36, r: 7, fill: '#E5DDF2' },
          { cx: 275, cy: 49, r: 6, fill: '#F5DDE2' },
          { cx: 279, cy: 61, r: 5, fill: '#E5DDF2' },
        ].map((b, idx) => (
          <circle
            key={idx}
            cx={b.cx}
            cy={b.cy}
            r={b.r}
            fill={b.fill}
            opacity={b.op ?? 0.88}
          />
        ))}
        {/* Sage Leaves */}
        <path d="M84 30C78 20 85 12 94 16C94 24 89 29 84 30Z" fill="#A7B59A" opacity="0.8" />
        <path d="M236 30C242 20 235 12 226 16C226 24 231 29 236 30Z" fill="#A7B59A" opacity="0.8" />
      </svg>
    );
  }

  const primaryPetal =
    variant === 'lavender'
      ? '#E5DDF2'
      : variant === 'peach'
        ? '#F6D5C1'
        : variant === 'sage'
          ? '#DDE5D5'
          : '#F5DDE2';

  const deepPetal =
    variant === 'lavender'
      ? '#B4A2D8'
      : variant === 'peach'
        ? '#DF9B7C'
        : variant === 'sage'
          ? '#A7B59A'
          : '#C98291';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 220"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Botanical Stems */}
      <path
        d="M14 202C48 156 88 110 156 54"
        stroke="#7D9171"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M44 162C42 128 56 96 86 68"
        stroke="#8EA188"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M84 128C118 126 150 112 184 86"
        stroke="#8EA188"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* Sage Leaves */}
      <path d="M56 144C32 134 26 108 42 94C58 106 62 128 56 144Z" fill="#A7B59A" opacity="0.72" />
      <path d="M98 118C104 92 124 82 142 92C134 112 116 122 98 118Z" fill="#A7B59A" opacity="0.68" />
      <path d="M124 88C114 62 126 42 146 42C148 64 140 80 124 88Z" fill="#8EA188" opacity="0.65" />
      <path d="M148 108C168 104 188 114 192 132C172 134 154 126 148 108Z" fill="#A7B59A" opacity="0.62" />

      {/* Main Watercolor Peony / Rose Bloom */}
      <g transform="translate(86 88)">
        <circle cx="0" cy="-16" r="24" fill={primaryPetal} opacity="0.85" />
        <circle cx="18" cy="-4" r="23" fill={primaryPetal} opacity="0.82" />
        <circle cx="10" cy="16" r="23" fill={primaryPetal} opacity="0.85" />
        <circle cx="-14" cy="14" r="22" fill={primaryPetal} opacity="0.85" />
        <circle cx="-18" cy="-6" r="22" fill={primaryPetal} opacity="0.82" />
        <circle cx="0" cy="0" r="18" fill={deepPetal} opacity="0.45" />
        <path
          d="M-8 -6C-2 -14 10 -12 12 -3C14 6 4 12 -4 9C-11 6 -11 -2 -5 -5"
          stroke="#FFF9F3"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.85"
        />
        <circle cx="0" cy="0" r="5" fill="#C6A46A" opacity="0.75" />
      </g>

      {/* Secondary Blossom Bud */}
      <g transform="translate(154 56)">
        <circle cx="0" cy="-10" r="14" fill={primaryPetal} opacity="0.88" />
        <circle cx="11" cy="2" r="13" fill={deepPetal} opacity="0.55" />
        <circle cx="-9" cy="4" r="13" fill={primaryPetal} opacity="0.88" />
        <circle cx="1" cy="2" r="6" fill="#C6A46A" opacity="0.68" />
      </g>

      {/* Tiny White Jasmine & Gold Pollen Accents */}
      <g transform="translate(46 72)">
        <circle cx="0" cy="-6" r="5.5" fill="#FFF9F3" opacity="0.95" />
        <circle cx="6" cy="1" r="5.5" fill="#FFF9F3" opacity="0.95" />
        <circle cx="-6" cy="1" r="5.5" fill="#FFF9F3" opacity="0.95" />
        <circle cx="0" cy="6" r="5.5" fill="#FFF9F3" opacity="0.95" />
        <circle cx="0" cy="0" r="2.5" fill="#C6A46A" />
      </g>
      <g transform="translate(178 98)">
        <circle cx="0" cy="-5" r="4.5" fill="#FFF9F3" opacity="0.95" />
        <circle cx="5" cy="1" r="4.5" fill="#FFF9F3" opacity="0.95" />
        <circle cx="-5" cy="1" r="4.5" fill="#FFF9F3" opacity="0.95" />
        <circle cx="0" cy="5" r="4.5" fill="#FFF9F3" opacity="0.95" />
        <circle cx="0" cy="0" r="2" fill="#C6A46A" />
      </g>
    </svg>
  );
};
