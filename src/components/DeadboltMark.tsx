import React, { useId } from 'react';
import { clamp } from '../video/timeline';

export interface DeadboltMarkProps {
  /** 0 = bolt retracted left, 1 = bolt slid right and locked into D-housing */
  boltProgress?: number;
  /** 0 = hidden, 1 = full milled titanium housing seated */
  housingProgress?: number;
  size?: number;
  className?: string;
  showCallouts?: boolean;
}

/**
 * V2-C Sliding Deadbolt Pin Hero Mark
 * Milled Titanium D-shaped lock housing, horizontal Cobalt-to-Cyan sliding
 * deadbolt cylinder with micro-etched bolt notches, and crisp keyhole aperture.
 */
export const DeadboltMark: React.FC<DeadboltMarkProps> = ({
  boltProgress = 1,
  housingProgress = 1,
  size = 180,
  className = '',
  showCallouts = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const bp = clamp(boltProgress, 0, 1.04);
  const hp = clamp(housingProgress, 0, 1);

  // Bolt translates smoothly from x = -46 (retracted) to x = 0 (locked into bore)
  const boltTranslateX = (1 - bp) * -46;
  const isLocked = bp >= 0.96;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="DEADBOLT TECH. V2-C Sliding Deadbolt Pin mark"
    >
      <defs>
        {/* Brushed Cold Titanium Milled Housing Gradient */}
        <linearGradient id={`${uid}-titanium`} x1="34" y1="24" x2="188" y2="196" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EFF4FA" />
          <stop offset="28%" stopColor="#C8D3E1" />
          <stop offset="56%" stopColor="#94A3B8" />
          <stop offset="82%" stopColor="#DCE3EC" />
          <stop offset="100%" stopColor="#7C8CA1" />
        </linearGradient>

        {/* Recessed Inner Chamfer */}
        <linearGradient id={`${uid}-recess`} x1="48" y1="40" x2="174" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0C121C" />
          <stop offset="100%" stopColor="#16202F" />
        </linearGradient>

        {/* Cobalt-to-Cyan Sliding Deadbolt Cylinder */}
        <linearGradient id={`${uid}-bolt`} x1="20" y1="110" x2="180" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="48%" stopColor="#2563EB" />
          <stop offset="78%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>

        {/* Top Specular Edge on Cylinder */}
        <linearGradient id={`${uid}-bolt-sheen`} x1="0" y1="88" x2="0" y2="132" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="24%" stopColor="#FFFFFF" stopOpacity="0.06" />
          <stop offset="76%" stopColor="#000000" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.45" />
        </linearGradient>

        {/* Clip to prevent bolt bleed outside right catch bore */}
        <clipPath id={`${uid}-bolt-clip`}>
          <rect x="8" y="72" width="194" height="76" rx="4" />
        </clipPath>
      </defs>

      {/* Optional Architectural Precision CAD Reticles */}
      {showCallouts && (
        <g opacity={0.42 * hp} stroke="#475569" strokeWidth="1">
          <line x1="12" y1="110" x2="26" y2="110" />
          <line x1="194" y1="110" x2="208" y2="110" />
          <line x1="110" y1="10" x2="110" y2="24" />
          <line x1="110" y1="196" x2="110" y2="210" />
          <path d="M22 34 L22 22 L34 22" />
          <path d="M186 22 L198 22 L198 34" />
          <path d="M22 186 L22 198 L34 198" />
          <path d="M186 198 L198 198 L198 186" />
        </g>
      )}

      {/* Milled Titanium D-Shaped Lock Housing */}
      <g
        style={{
          opacity: hp,
          transform: `scale(${0.92 + 0.08 * hp})`,
          transformOrigin: '110px 110px',
        }}
      >
        {/* Outer Drop Base Plate */}
        <path
          d="M 46 32 H 116 C 160 32 188 64 188 110 C 188 156 160 188 116 188 H 46 C 40.5 188 36 183.5 36 178 V 42 C 36 36.5 40.5 32 46 32 Z"
          fill={`url(#${uid}-titanium)`}
          stroke="#DCE3EC"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />

        {/* Machined Inner Perimeter Bevel */}
        <path
          d="M 52 44 H 114 C 150 44 174 70 174 110 C 174 150 150 176 114 176 H 52 C 49.8 176 48 174.2 48 172 V 48 C 48 45.8 49.8 44 52 44 Z"
          fill={`url(#${uid}-recess)`}
          stroke="#080C12"
          strokeWidth="2"
        />

        {/* Milled Horizontal Bolt Guide Track */}
        <rect
          x="36"
          y="88"
          width="152"
          height="44"
          rx="2"
          fill="#090E16"
          stroke="#263244"
          strokeWidth="1.5"
        />

        {/* Micro Torx Corner Fasteners on Titanium D-Flange */}
        <circle cx="56" cy="54" r="3" fill="#0D1420" stroke="#94A3B8" strokeWidth="1" />
        <circle cx="56" cy="166" r="3" fill="#0D1420" stroke="#94A3B8" strokeWidth="1" />
        <circle cx="116" cy="54" r="3" fill="#0D1420" stroke="#94A3B8" strokeWidth="1" />
        <circle cx="116" cy="166" r="3" fill="#0D1420" stroke="#94A3B8" strokeWidth="1" />

        {/* Right-side Strike Catch Bore Indicator */}
        <rect
          x="166"
          y="91"
          width="18"
          height="38"
          rx="2"
          fill="#060A10"
          stroke={isLocked ? '#06B6D4' : '#334155'}
          strokeOpacity={isLocked ? 0.8 : 0.6}
          strokeWidth="1.5"
        />

        {/* Horizontal Cobalt-to-Cyan Sliding Deadbolt Cylinder */}
        <g clipPath={`url(#${uid}-bolt-clip)`}>
          <g style={{ transform: `translateX(${boltTranslateX}px)` }}>
            {/* Bolt Main Shaft */}
            <rect
              x="24"
              y="92"
              width="148"
              height="36"
              rx="4"
              fill={`url(#${uid}-bolt)`}
            />
            {/* Cylindrical Machined Highlight */}
            <rect
              x="24"
              y="92"
              width="148"
              height="36"
              rx="4"
              fill={`url(#${uid}-bolt-sheen)`}
            />
            {/* Chamfered Cyan Locking Nose */}
            <path
              d="M 164 92 H 174 L 182 99 V 121 L 174 128 H 164 V 92 Z"
              fill="#06B6D4"
            />
            <path
              d="M 164 92 H 174 L 182 99 V 107 H 164 V 92 Z"
              fill="#FFFFFF"
              fillOpacity="0.22"
            />

            {/* Micro-Etched Bolt Notches (Precision Tactile Grip) */}
            <g stroke="#080C12" strokeOpacity="0.55" strokeWidth="2.2" strokeLinecap="round">
              <line x1="42" y1="98" x2="42" y2="122" />
              <line x1="50" y1="98" x2="50" y2="122" />
              <line x1="58" y1="98" x2="58" y2="122" />
              <line x1="66" y1="98" x2="66" y2="122" />
            </g>
            {/* Etched Highlight Ridges */}
            <g stroke="#DCE3EC" strokeOpacity="0.35" strokeWidth="1" strokeLinecap="round">
              <line x1="43.5" y1="98" x2="43.5" y2="122" />
              <line x1="51.5" y1="98" x2="51.5" y2="122" />
              <line x1="59.5" y1="98" x2="59.5" y2="122" />
              <line x1="67.5" y1="98" x2="67.5" y2="122" />
            </g>

            {/* Center Bolt Registration Groove */}
            <line x1="80" y1="110" x2="156" y2="110" stroke="#080C12" strokeOpacity="0.28" strokeWidth="1.5" />
          </g>
        </g>

        {/* Crisp Keyhole Aperture Centered on Titanium Lock Bridge */}
        <g>
          <circle
            cx="114"
            cy="106"
            r="14"
            fill="#141A24"
            stroke="#DCE3EC"
            strokeOpacity="0.65"
            strokeWidth="2"
          />
          <circle cx="114" cy="103" r="5.2" fill="#080C12" />
          <path d="M 111.5 106 L 116.5 106 L 118 117 H 110 L 111.5 106 Z" fill="#080C12" />
          {/* Precision Vertical Keyway Slit */}
          <line x1="114" y1="101" x2="114" y2="115" stroke="#3B82F6" strokeOpacity="0.55" strokeWidth="1.2" />
        </g>
      </g>
    </svg>
  );
};
