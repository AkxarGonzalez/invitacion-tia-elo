import React from 'react';

const RUBY = '#8F0B13';
const BURGUNDY = '#4A080D';
const GOLD = '#D4AF37';
const GOLD_LIGHT = '#F4DF93';
const GOLD_DARK = '#9A7418';
const IVORY = '#F5F2EB';
const CHARCOAL = '#1A1412';

/**
 * Corona dorada lujosa (#D4AF37) con detalles en rubí (#8F0B13).
 */
export function GoldenCrownSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 160 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="crownGold" x1="15" y1="15" x2="145" y2="85" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={GOLD_LIGHT} />
          <stop offset="45%" stopColor={GOLD} />
          <stop offset="85%" stopColor={GOLD_DARK} />
          <stop offset="100%" stopColor={GOLD} />
        </linearGradient>
        <linearGradient id="crownRim" x1="25" y1="68" x2="135" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={GOLD_DARK} />
          <stop offset="50%" stopColor={GOLD_LIGHT} />
          <stop offset="100%" stopColor={GOLD_DARK} />
        </linearGradient>
      </defs>

      {/* Picos traseros sutiles */}
      <path
        d="M44 64 L54 34 L69 52 L80 24 L91 52 L106 34 L116 64 Z"
        fill={GOLD_DARK}
        opacity="0.72"
      />

      {/* Cuerpo principal de la corona */}
      <path
        d="M22 66 L15 28 L46 48 L80 16 L114 48 L145 28 L138 66 Z"
        fill="url(#crownGold)"
        stroke={GOLD_DARK}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Líneas de filigrana interna */}
      <path
        d="M27 62 L23 36 L47 52 L80 23 L113 52 L137 36 L133 62"
        stroke={GOLD_LIGHT}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
      />

      {/* Perlas en las puntas */}
      <circle cx="15" cy="25" r="4.2" fill="url(#crownGold)" stroke={GOLD_DARK} strokeWidth="1.2" />
      <circle cx="54" cy="31" r="3.4" fill="url(#crownGold)" stroke={GOLD_DARK} strokeWidth="1.2" />
      <circle cx="80" cy="12" r="5" fill="url(#crownGold)" stroke={GOLD_DARK} strokeWidth="1.2" />
      <circle cx="106" cy="31" r="3.4" fill="url(#crownGold)" stroke={GOLD_DARK} strokeWidth="1.2" />
      <circle cx="145" cy="25" r="4.2" fill="url(#crownGold)" stroke={GOLD_DARK} strokeWidth="1.2" />

      {/* Joya rubí central en el cuerpo */}
      <path d="M80 39 L87 49 L80 59 L73 49 Z" fill={RUBY} stroke={GOLD_LIGHT} strokeWidth="1.2" />
      <circle cx="49" cy="54" r="3.2" fill={RUBY} stroke={GOLD_LIGHT} strokeWidth="1" />
      <circle cx="111" cy="54" r="3.2" fill={RUBY} stroke={GOLD_LIGHT} strokeWidth="1" />

      {/* Banda base de la corona */}
      <rect x="20" y="66" width="120" height="12" rx="5" fill="url(#crownRim)" stroke={GOLD_DARK} strokeWidth="1.6" />
      <circle cx="40" cy="72" r="2.2" fill={RUBY} />
      <circle cx="60" cy="72" r="2" fill={IVORY} opacity="0.9" />
      <circle cx="80" cy="72" r="2.8" fill={RUBY} />
      <circle cx="100" cy="72" r="2" fill={IVORY} opacity="0.9" />
      <circle cx="120" cy="72" r="2.2" fill={RUBY} />
    </svg>
  );
}

/**
 * Sello de cera dorado/rojo rubí para la pantalla de portada.
 */
export function WaxSealSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="waxRuby" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#B81621" />
          <stop offset="55%" stopColor={RUBY} />
          <stop offset="100%" stopColor="#4A080D" />
        </radialGradient>
        <linearGradient id="sealGold" x1="20" y1="20" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={GOLD_LIGHT} />
          <stop offset="50%" stopColor={GOLD} />
          <stop offset="100%" stopColor={GOLD_DARK} />
        </linearGradient>
      </defs>

      {/* Borde orgánico de cera derretida */}
      <path
        d="M60 6 C72 5, 84 10, 93 17 C104 25, 113 36, 114 50 C115 63, 112 77, 104 88 C96 99, 82 110, 67 113 C52 116, 37 112, 25 103 C14 94, 6 80, 6 64 C6 48, 12 34, 21 23 C30 12, 45 7, 60 6 Z"
        fill="url(#waxRuby)"
        stroke="url(#sealGold)"
        strokeWidth="2.4"
      />
      {/* Aro interior en relieve dorado */}
      <circle cx="60" cy="60" r="41" fill="none" stroke="url(#sealGold)" strokeWidth="2.4" />
      <circle cx="60" cy="60" r="35" fill="none" stroke={GOLD_LIGHT} strokeWidth="0.9" strokeDasharray="3 3" opacity="0.8" />

      {/* Mini corona + monograma E en el centro del sello */}
      <path
        d="M44 43 L47 32 L54 38 L60 28 L66 38 L73 32 L76 43 Z"
        fill="url(#sealGold)"
      />
      <text
        x="60"
        y="78"
        textAnchor="middle"
        fill="url(#sealGold)"
        fontFamily="Great Vibes, Cormorant Garamond, serif"
        fontSize="40"
        fontWeight="bold"
      >
        E
      </text>
    </svg>
  );
}

/**
 * Moño de satén rojo rubí (#8F0B13) con reflejos satinados y detalles dorados.
 */
export function SatinBowSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 180 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="satinLeft" x1="12" y1="16" x2="88" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B8141E" />
          <stop offset="50%" stopColor={RUBY} />
          <stop offset="100%" stopColor="#56060B" />
        </linearGradient>
        <linearGradient id="satinRight" x1="168" y1="16" x2="92" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B8141E" />
          <stop offset="50%" stopColor={RUBY} />
          <stop offset="100%" stopColor="#56060B" />
        </linearGradient>
        <linearGradient id="satinTail" x1="90" y1="44" x2="90" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#69080E" />
          <stop offset="55%" stopColor={RUBY} />
          <stop offset="100%" stopColor="#4A080D" />
        </linearGradient>
      </defs>

      {/* Listones colgantes */}
      <path
        d="M84 44 C73 59, 58 72, 41 82 L53 76 L58 84 C69 72, 79 58, 88 46 Z"
        fill="url(#satinTail)"
        stroke={GOLD}
        strokeWidth="0.9"
        strokeOpacity="0.6"
      />
      <path
        d="M96 44 C107 59, 122 72, 139 82 L127 76 L122 84 C111 72, 101 58, 92 46 Z"
        fill="url(#satinTail)"
        stroke={GOLD}
        strokeWidth="0.9"
        strokeOpacity="0.6"
      />

      {/* Lazo izquierdo de satén */}
      <path
        d="M84 36 C65 11, 24 6, 14 23 C6 36, 17 56, 42 54 C62 52, 76 45, 84 41 Z"
        fill="url(#satinLeft)"
        stroke={GOLD}
        strokeWidth="1"
        strokeOpacity="0.55"
      />
      {/* Pliegue brillante izquierdo */}
      <path
        d="M78 38 C60 27, 36 25, 25 32 C21 35, 25 41, 37 42 C52 44, 67 42, 78 39"
        fill="#4A080D"
        opacity="0.45"
      />
      <path
        d="M74 33 C56 19, 32 15, 22 22"
        stroke="#F6B8BC"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.35"
      />

      {/* Lazo derecho de satén */}
      <path
        d="M96 36 C115 11, 156 6, 166 23 C174 36, 163 56, 138 54 C118 52, 104 45, 96 41 Z"
        fill="url(#satinRight)"
        stroke={GOLD}
        strokeWidth="1"
        strokeOpacity="0.55"
      />
      <path
        d="M102 38 C120 27, 144 25, 155 32 C159 35, 155 41, 143 42 C128 44, 113 42, 102 39"
        fill="#4A080D"
        opacity="0.45"
      />
      <path
        d="M106 33 C124 19, 148 15, 158 22"
        stroke="#F6B8BC"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.35"
      />

      {/* Nudo central */}
      <rect
        x="79"
        y="28"
        width="22"
        height="22"
        rx="8"
        fill={RUBY}
        stroke={GOLD}
        strokeWidth="1.3"
      />
      <path d="M84 33 C88 31, 92 31, 96 33" stroke="#F6B8BC" strokeWidth="1.3" strokeLinecap="round" opacity="0.45" />
    </svg>
  );
}

/**
 * Destello dorado de 4 puntas (#D4AF37).
 */
export function GoldSparkle({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path
        d="M14 1.5 C15.2 9.4, 18.6 12.8, 26.5 14 C18.6 15.2, 15.2 18.6, 14 26.5 C12.8 18.6, 9.4 15.2, 1.5 14 C9.4 12.8, 12.8 9.4, 14 1.5 Z"
        fill={GOLD}
      />
    </svg>
  );
}

/**
 * Divisor elegante dorado/rubí con pequeño diamante central.
 */
export function LuxuryDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 my-5 ${className}`} aria-hidden="true">
      <div className="h-[1px] flex-1 max-w-[115px] bg-gradient-to-r from-transparent via-[#D4AF37] to-[#8F0B13]/65" />
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none">
        <path d="M12 2 L16.5 12 L12 22 L7.5 12 Z" fill={RUBY} stroke={GOLD} strokeWidth="1.2" />
      </svg>
      <div className="h-[1px] flex-1 max-w-[115px] bg-gradient-to-l from-transparent via-[#D4AF37] to-[#8F0B13]/65" />
    </div>
  );
}

/**
 * Encaje borgoña (#4A080D) elegante para el remate inferior de la tarjeta en arco.
 */
export function BurgundyLaceSvg({ className = '' }) {
  const scallops = [0, 48, 96, 144, 192, 240, 288, 336, 384];
  return (
    <svg
      viewBox="0 0 432 52"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Banda superior fina de encaje */}
      <line x1="0" y1="5" x2="432" y2="5" stroke={GOLD} strokeWidth="1" opacity="0.65" />
      <line x1="0" y1="8" x2="432" y2="8" stroke={BURGUNDY} strokeWidth="2.5" />

      {scallops.map((x) => (
        <g key={x} transform={`translate(${x}, 0)`}>
          {/* Onda principal borgoña */}
          <path
            d="M0 8 H48 V20 C48 35, 36 46, 24 46 C12 46, 0 35, 0 20 Z"
            fill={BURGUNDY}
          />
          {/* Borde festoneado exterior fino */}
          <path
            d="M2 20 C2 33, 12 43, 24 43 C36 43, 46 33, 46 20"
            stroke={GOLD}
            strokeWidth="0.85"
            strokeOpacity="0.55"
            fill="none"
          />
          {/* Calados del encaje en marfil */}
          <circle cx="24" cy="23" r="6" fill={IVORY} opacity="0.92" />
          <circle cx="24" cy="23" r="2.6" fill={BURGUNDY} />
          <circle cx="11" cy="17" r="2.2" fill={IVORY} opacity="0.85" />
          <circle cx="37" cy="17" r="2.2" fill={IVORY} opacity="0.85" />
          <circle cx="24" cy="36" r="2" fill={GOLD} opacity="0.85" />
          <circle cx="14" cy="30" r="1.4" fill={IVORY} opacity="0.75" />
          <circle cx="34" cy="30" r="1.4" fill={IVORY} opacity="0.75" />
        </g>
      ))}
    </svg>
  );
}

/* ============================================================================
   Ilustraciones minimalistas de regalos (paleta rubí #8F0B13, marfil y dorado)
   ============================================================================ */

export function SocksIllustration({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <g transform="translate(6, -2) rotate(7 32 32)">
        <path
          d="M27 12 H41 V34 C41 39, 44 42, 49 44 C53 45.5, 54 50, 50 53 C46 55.5, 39 53, 33 49 C28 45.5, 27 40, 27 34 Z"
          fill="#E9DFD2"
          stroke={RUBY}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M27 17 H41" stroke={GOLD} strokeWidth="1.7" strokeLinecap="round" />
      </g>
      <g transform="translate(-4, 2) rotate(-6 26 34)">
        <path
          d="M17 12 H31 V34 C31 39, 34 42, 40 44.5 C44.5 46.5, 45 51.5, 40.5 54 C36 56.5, 29 53.5, 23 49.5 C18 46, 17 40, 17 34 Z"
          fill={IVORY}
          stroke={RUBY}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M17 18 H31" stroke={RUBY} strokeWidth="1.7" strokeLinecap="round" />
        <path d="M21 12.5 V17.5 M25 12.5 V17.5 M28.5 12.5 V17.5" stroke={GOLD} strokeWidth="1.3" strokeLinecap="round" />
        <path d="M17.5 23 H30.5 M17.5 27 H30.5" stroke={RUBY} strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />
        <path d="M18 39 C22 39, 25 42, 24 47" stroke={RUBY} strokeWidth="1.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function SlippersIllustration({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <g transform="rotate(-10 22 33)">
        <path
          d="M14 20 C14 13, 26 13, 27 21 C28 30, 27 41, 25 48 C23.5 53, 15.5 53, 14 48 C12.5 41, 13 29, 14 20 Z"
          fill={IVORY}
          stroke={RUBY}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13 28 C15 24, 25 24, 27 28 C27 32, 25 35, 20.5 35 C16 35, 13 32, 13 28 Z"
          fill="#EBD8D4"
          stroke={RUBY}
          strokeWidth="1.6"
        />
        <circle cx="20.5" cy="24.5" r="2.2" fill={GOLD} />
      </g>
      <g transform="translate(2, 2) rotate(10 43 35)">
        <path
          d="M36 20 C36 13, 48 13, 49 21 C50 30, 49 41, 47 48 C45.5 53, 37.5 53, 36 48 C34.5 41, 35 29, 36 20 Z"
          fill={IVORY}
          stroke={RUBY}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M35 28 C37 24, 47 24, 49 28 C49 32, 47 35, 42.5 35 C38 35, 35 32, 35 28 Z"
          fill="#EBD8D4"
          stroke={RUBY}
          strokeWidth="1.6"
        />
        <circle cx="42.5" cy="24.5" r="2.2" fill={GOLD} />
      </g>
    </svg>
  );
}

export function PajamasIllustration({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path
        d="M23 33 H43 L46 54 H37 L33 41 L29 54 H20 Z"
        fill="#EBD8D4"
        stroke={RUBY}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M23 36.5 H43" stroke={GOLD} strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M24 12 L15 17 L12 29 L18.5 31 L21 22 V35 H43 V22 L45.5 31 L52 29 L49 17 L40 12 L36 14.5 C34 15.5, 30 15.5, 28 14.5 Z"
        fill={IVORY}
        stroke={RUBY}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M27.5 13.5 L32 20 L36.5 13.5" stroke={RUBY} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M32 20 V35" stroke={RUBY} strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="32" cy="24" r="1.2" fill={GOLD} />
      <circle cx="32" cy="28.5" r="1.2" fill={GOLD} />
      <circle cx="32" cy="32.5" r="1.2" fill={GOLD} />
      <path
        d="M35.5 23 H40 V27.5 C40 28.5, 38.8 29.2, 37.75 29.2 C36.7 29.2, 35.5 28.5, 35.5 27.5 Z"
        fill="#EBD8D4"
        stroke={RUBY}
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function FlowersIllustration({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path
        d="M17 28 L32 54 L47 28 C41 31, 23 31, 17 28 Z"
        fill="#EBD8D4"
        stroke={RUBY}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M29 48 L26 57 M32 49 V58 M35 48 L38 57" stroke={CHARCOAL} strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
      <path d="M21 28 C15 24, 14 18, 19 17 C22 19, 23 24, 21 28 Z" fill={IVORY} stroke={RUBY} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M43 28 C49 24, 50 18, 45 17 C42 19, 41 24, 43 28 Z" fill={IVORY} stroke={RUBY} strokeWidth="1.6" strokeLinejoin="round" />

      {[
        { x: 21, y: 20, s: 0.9 },
        { x: 43, y: 21, s: 0.9 },
        { x: 32, y: 15, s: 1.05 },
      ].map((f, idx) => (
        <g key={idx} transform={`translate(${f.x}, ${f.y}) scale(${f.s})`}>
          <circle cx="0" cy="-4" r="3.1" fill={IVORY} stroke={RUBY} strokeWidth="1.6" />
          <circle cx="4" cy="-1" r="3.1" fill={IVORY} stroke={RUBY} strokeWidth="1.6" />
          <circle cx="2.5" cy="3.5" r="3.1" fill={IVORY} stroke={RUBY} strokeWidth="1.6" />
          <circle cx="-2.5" cy="3.5" r="3.1" fill={IVORY} stroke={RUBY} strokeWidth="1.6" />
          <circle cx="-4" cy="-1" r="3.1" fill={IVORY} stroke={RUBY} strokeWidth="1.6" />
          <circle cx="0" cy="0" r="2.4" fill={GOLD} />
        </g>
      ))}

      <path d="M32 41 C28 38, 25 39.5, 26 42 C27 44, 30 43, 32 41 Z" fill={RUBY} />
      <path d="M32 41 C36 38, 39 39.5, 38 42 C37 44, 34 43, 32 41 Z" fill={RUBY} />
      <path d="M31 42 L28 47 M33 42 L36 47" stroke={RUBY} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
