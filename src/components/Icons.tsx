import React from 'react';

export function MoonbellLogoMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-[10px] bg-[#222038] text-[#fdfcfa] shrink-0 ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="w-[18px] h-[18px]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M15.4 4.2a8.2 8.2 0 1 0 4.4 13.6 7.2 7.2 0 0 1-4.4-13.6Z"
          fill="#fdfcfa"
          opacity="0.96"
        />
        <circle cx="17.8" cy="7.4" r="1.1" fill="#e8e2ff" />
      </svg>
    </span>
  );
}

export function CrescentOutlineIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12.9 3.6a6.8 6.8 0 1 0 3.5 11.4 5.9 5.9 0 0 1-3.5-11.4Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function RoomKeyTagIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 92"
      fill="none"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="fobShadow" x="-20%" y="-10%" width="140%" height="135%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#222038" floodOpacity="0.1" />
        </filter>
      </defs>

      {/* Top key ring */}
      <circle
        cx="27"
        cy="13"
        r="8.5"
        stroke="#b4bec2"
        strokeWidth="2.4"
        fill="none"
      />
      <circle
        cx="27"
        cy="13"
        r="8.5"
        stroke="#e2e8ea"
        strokeWidth="0.9"
        fill="none"
      />

      {/* Tilted mint key fob body */}
      <g transform="rotate(14 34 50)" filter="url(#fobShadow)">
        <rect
          x="14"
          y="18"
          width="40"
          height="62"
          rx="18"
          fill="#c0e2d6"
        />
        <rect
          x="17.5"
          y="21.5"
          width="33"
          height="55"
          rx="14.5"
          stroke="#9bc4b6"
          strokeWidth="1.2"
          fill="none"
        />
        {/* Brass/silver grommet hole */}
        <circle cx="34" cy="27.5" r="3.4" fill="#f7f5f9" stroke="#99bdae" strokeWidth="1.2" />
        {/* Embossed crescent moon emblem */}
        <path
          d="M36.5 41.2a10.2 10.2 0 1 0 5.5 16.9 8.7 8.7 0 0 1-5.5-16.9Z"
          stroke="#6d9e8f"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="#b0d6c8"
        />
        {/* Subtle bottom dot */}
        <circle cx="34" cy="69" r="1.4" fill="#82b0a2" />
      </g>
    </svg>
  );
}

export function DuskInnIllustration() {
  return (
    <svg
      viewBox="0 0 420 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Moonbell Inn at dusk, with glowing windows, a striped awning and a crescent moon."
      className="w-full h-full block"
    >
      <title>Moonbell Inn at dusk, with glowing windows, a striped awning and a crescent moon.</title>
      <defs>
        <linearGradient id="duskSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#262344" />
          <stop offset="52%" stopColor="#453d70" />
          <stop offset="100%" stopColor="#7b6d9f" />
        </linearGradient>
        <linearGradient id="glowWarm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff2b8" />
          <stop offset="100%" stopColor="#f3bd66" />
        </linearGradient>
        <radialGradient id="moonHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff5d2" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#fff5d2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="facadeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#353057" />
          <stop offset="100%" stopColor="#262242" />
        </linearGradient>
        <radialGradient id="awningGlow" cx="50%" cy="0%" r="90%">
          <stop offset="0%" stopColor="#f6c76d" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#f6c76d" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Dusk sky backdrop */}
      <rect width="420" height="220" fill="url(#duskSky)" />

      {/* Subtle stars */}
      <g fill="#f9f2d8" opacity="0.78">
        <circle cx="48" cy="36" r="1.4" />
        <circle cx="88" cy="64" r="1" opacity="0.6" />
        <circle cx="132" cy="28" r="1.2" opacity="0.7" />
        <circle cx="294" cy="46" r="1.3" />
        <circle cx="326" cy="26" r="1" opacity="0.6" />
        <circle cx="386" cy="88" r="1.2" opacity="0.55" />
        <circle cx="30" cy="102" r="1" opacity="0.5" />
      </g>

      {/* Crescent moon & halo */}
      <circle cx="352" cy="52" r="38" fill="url(#moonHalo)" />
      <path
        d="M356 30a22 22 0 1 0 14 38 18.5 18.5 0 0 1-14-38Z"
        fill="#fdf1c7"
      />

      {/* Distant soft hills */}
      <path
        d="M0 170 Q65 142 135 162 T285 156 T420 166 L420 220 L0 220 Z"
        fill="#2d284b"
      />

      {/* Chimney */}
      <rect x="262" y="54" width="22" height="36" fill="#211d3a" />
      <rect x="258" y="50" width="30" height="6" rx="1.5" fill="#1b1831" />
      {/* Soft chimney smoke curl */}
      <path
        d="M273 46 C272 38, 282 34, 279 25 C277 19, 284 15, 283 10"
        stroke="#c9c0e0"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.28"
        fill="none"
      />

      {/* Main inn roof */}
      <path d="M98 100 L122 66 L298 66 L322 100 Z" fill="#1f1b36" />
      {/* Roof crest trim */}
      <rect x="118" y="64" width="184" height="4" rx="2" fill="#463e6e" />

      {/* Center gable / bell turret */}
      <path d="M180 68 L210 38 L240 68 Z" fill="#252041" />
      <circle cx="210" cy="56" r="6" fill="url(#glowWarm)" />
      {/* Tiny weathervane moon finial */}
      <line x1="210" y1="38" x2="210" y2="26" stroke="#d9d0ee" strokeWidth="1.5" />
      <circle cx="210" cy="24" r="2.2" fill="#fdf1c7" />

      {/* Main inn facade */}
      <rect x="108" y="100" width="204" height="96" fill="url(#facadeGrad)" />
      {/* Subtle cornice molding */}
      <rect x="102" y="96" width="216" height="6" rx="2" fill="#4a4272" />
      <rect x="108" y="142" width="204" height="3" fill="#433b68" opacity="0.7" />

      {/* Upper floor glowing windows */}
      {[128, 174, 224, 270].map((wx) => (
        <g key={wx}>
          <rect x={wx - 2} y={111} width="26" height="25" rx="3" fill="#1c1833" />
          <rect x={wx} y={113} width="22" height="21" rx="2" fill="url(#glowWarm)" />
          <line x1={wx + 11} y1={113} x2={wx + 11} y2={134} stroke="#443952" strokeWidth="1.5" />
          <line x1={wx} y1={123.5} x2={wx + 22} y2={123.5} stroke="#443952" strokeWidth="1.5" />
          <rect x={wx - 3} y={134} width="28" height="3" rx="1" fill="#5e5586" />
        </g>
      ))}

      {/* Lower floor side glowing windows */}
      {[124, 268].map((wx) => (
        <g key={`low-${wx}`}>
          <rect x={wx - 2} y={154} width="30" height="28" rx="3" fill="#1c1833" />
          <rect x={wx} y={156} width="26" height="24" rx="2" fill="url(#glowWarm)" />
          <line x1={wx + 13} y1={156} x2={wx + 13} y2={180} stroke="#443952" strokeWidth="1.5" />
          <line x1={wx} y1={168} x2={wx + 26} y2={168} stroke="#443952" strokeWidth="1.5" />
          {/* Little mint flowerbox */}
          <rect x={wx - 3} y={179} width="32" height="5" rx="1.5" fill="#7da99b" />
        </g>
      ))}

      {/* Center arched entrance door */}
      <path d="M192 196 L192 164 A18 18 0 0 1 228 164 L228 196 Z" fill="#1a162e" />
      <path d="M195 196 L195 166 A15 15 0 0 1 225 166 L225 196 Z" fill="url(#glowWarm)" opacity="0.9" />
      <line x1="210" y1="151" x2="210" y2="196" stroke="#3c334b" strokeWidth="1.6" />
      <rect x="195" y="177" width="30" height="19" fill="#524670" opacity="0.72" />

      {/* Warm glow under awning */}
      <path d="M168 158 L252 158 L266 196 L154 196 Z" fill="url(#awningGlow)" />

      {/* Striped boutique awning */}
      <g>
        <path d="M166 144 L254 144 L260 158 L160 158 Z" fill="#f7f1e6" />
        {[172, 190, 208, 226, 244].map((sx, idx) => (
          <path
            key={sx}
            d={`M${sx} 144 L${sx + 9} 144 L${sx + 10 + (idx - 2) * 0.6} 158 L${sx - 1 + (idx - 2) * 0.6} 158 Z`}
            fill="#695c93"
          />
        ))}
        {/* Scalloped awning edge */}
        {[165, 174, 183, 192, 201, 210, 219, 228, 237, 246, 255].map((cx, i) => (
          <circle
            key={`sc-${cx}`}
            cx={cx}
            cy={158}
            r="4.6"
            fill={i % 2 === 0 ? '#f7f1e6' : '#695c93'}
          />
        ))}
      </g>

      {/* Cozy porch lantern */}
      <circle cx="178" cy="168" r="7" fill="#fff0b3" opacity="0.28" />
      <circle cx="178" cy="168" r="2.6" fill="#ffefad" />
      <circle cx="242" cy="168" r="7" fill="#fff0b3" opacity="0.28" />
      <circle cx="242" cy="168" r="2.6" fill="#ffefad" />

      {/* Side garden bushes / potted cypress */}
      <ellipse cx="98" cy="189" rx="14" ry="11" fill="#3b5b5c" />
      <ellipse cx="86" cy="193" rx="10" ry="8" fill="#2e4a4c" />
      <ellipse cx="322" cy="189" rx="14" ry="11" fill="#3b5b5c" />
      <ellipse cx="335" cy="193" rx="10" ry="8" fill="#2e4a4c" />

      {/* Cobblestone / terrace foreground */}
      <rect x="0" y="196" width="420" height="24" fill="#211d38" />
      <path d="M180 196 L240 196 L262 220 L158 220 Z" fill="#342e52" />
      <line x1="0" y1="196" x2="420" y2="196" stroke="#53497c" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}
