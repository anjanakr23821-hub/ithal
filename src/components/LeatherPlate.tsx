import React, { useId } from 'react';
import { BagMaterial, SilhouetteVariant } from '../types/bag';

interface LeatherPlateProps {
  silhouette: SilhouetteVariant;
  material: BagMaterial;
  colorHex: string;
  colorName?: string;
  angle?: 'front' | 'back';
  className?: string;
}

function shadeHex(hex: string, amount: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return hex;
  const r = Math.min(255, Math.max(0, parseInt(clean.slice(0, 2), 16) + amount));
  const g = Math.min(255, Math.max(0, parseInt(clean.slice(2, 4), 16) + amount));
  const b = Math.min(255, Math.max(0, parseInt(clean.slice(4, 6), 16) + amount));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

export const LeatherPlate: React.FC<LeatherPlateProps> = ({
  silhouette,
  material,
  colorHex,
  colorName,
  angle = 'front',
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const darkTone = shadeHex(colorHex, -34);
  const deepTone = shadeHex(colorHex, -52);
  const lightTone = shadeHex(colorHex, 28);
  const stitchColor = shadeHex(colorHex, 46);
  const brass = '#B5945F';
  const brassLight = '#DEC592';
  const isRaffia = material === 'Woven Raffia';
  const isSuede = material === 'Suede';

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none bg-[#EFEBE3] ${className}`}
    >
      <svg
        viewBox="0 0 300 400"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block transition-transform duration-500 ease-out"
        aria-hidden="true"
      >
        <defs>
          {/* Warm alabaster studio plaster backdrop */}
          <linearGradient id={`bg-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F6F3EE" />
            <stop offset="60%" stopColor="#EFEBE3" />
            <stop offset="100%" stopColor="#E4DDD0" />
          </linearGradient>

          {/* Subtle travertine plinth */}
          <linearGradient id={`plinth-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E5DDD0" />
            <stop offset="100%" stopColor="#CFC5B4" />
          </linearGradient>

          {/* Directional leather lighting gradient */}
          <linearGradient id={`body-${uid}`} x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor={lightTone} />
            <stop offset="48%" stopColor={colorHex} />
            <stop offset="100%" stopColor={darkTone} />
          </linearGradient>

          {/* Metallic brass gradient */}
          <linearGradient id={`brass-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={brassLight} />
            <stop offset="50%" stopColor={brass} />
            <stop offset="100%" stopColor="#84683D" />
          </linearGradient>

          {/* Subtle material texture */}
          <pattern
            id={`grain-${uid}`}
            width={isRaffia ? '8' : '6'}
            height={isRaffia ? '6' : '6'}
            patternUnits="userSpaceOnUse"
          >
            {isRaffia ? (
              <>
                <rect x="0" y="0" width="8" height="3" fill="rgba(255,255,255,0.14)" />
                <rect x="2" y="3" width="4" height="3" fill="rgba(0,0,0,0.09)" />
                <line x1="0" y1="3" x2="8" y2="3" stroke="rgba(0,0,0,0.11)" strokeWidth="0.6" />
              </>
            ) : isSuede ? (
              <>
                <circle cx="1.5" cy="1.5" r="0.8" fill="rgba(255,255,255,0.07)" />
                <circle cx="4.5" cy="4.2" r="0.9" fill="rgba(0,0,0,0.08)" />
                <circle cx="2" cy="5" r="0.5" fill="rgba(255,255,255,0.04)" />
              </>
            ) : (
              <>
                <circle cx="1.5" cy="2" r="0.7" fill="rgba(0,0,0,0.06)" />
                <circle cx="4.5" cy="4.5" r="0.7" fill="rgba(255,255,255,0.06)" />
              </>
            )}
          </pattern>

          {/* Soft contact shadow on plinth */}
          <radialGradient id={`shadow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1C1917" stopOpacity="0.28" />
            <stop offset="70%" stopColor="#1C1917" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#1C1917" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Backdrop & Pedestal */}
        <rect x="0" y="0" width="300" height="400" fill={`url(#bg-${uid})`} />
        <polygon points="0,310 300,310 300,400 0,400" fill={`url(#plinth-${uid})`} />
        <line x1="0" y1="310" x2="300" y2="310" stroke="rgba(255,255,255,0.65)" strokeWidth="1" />
        {/* Soft diagonal window shadow on backdrop */}
        <polygon points="0,0 130,0 60,310 0,310" fill="rgba(255,255,255,0.28)" />

        {/* Ground Shadow */}
        <ellipse cx="150" cy="316" rx="88" ry="12" fill={`url(#shadow-${uid})`} />

        {/* Silhouette Renderers */}
        {silhouette === 'structured-tote' && (
          <g>
            {/* Handles */}
            <path
              d="M110,162 C110,82 190,82 190,162"
              fill="none"
              stroke={darkTone}
              strokeWidth="9"
              strokeLinecap="round"
            />
            <path
              d="M110,162 C110,82 190,82 190,162"
              fill="none"
              stroke={lightTone}
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.45"
            />
            {/* Body */}
            <path
              d="M78,162 L222,162 L236,308 Q236,314 228,314 L72,314 Q64,314 64,308 Z"
              fill={`url(#body-${uid})`}
            />
            <path
              d="M78,162 L222,162 L236,308 Q236,314 228,314 L72,314 Q64,314 64,308 Z"
              fill={`url(#grain-${uid})`}
            />
            {/* Side Seam Gussets */}
            <line x1="88" y1="164" x2="77" y2="312" stroke={deepTone} strokeWidth="1" opacity="0.55" />
            <line x1="212" y1="164" x2="223" y2="312" stroke={deepTone} strokeWidth="1" opacity="0.55" />
            {/* Handle Tabs & Rivets */}
            <rect x="104" y="156" width="12" height="32" rx="4" fill={darkTone} />
            <rect x="184" y="156" width="12" height="32" rx="4" fill={darkTone} />
            <circle cx="110" cy="170" r="2.2" fill={`url(#brass-${uid})`} />
            <circle cx="110" cy="180" r="2.2" fill={`url(#brass-${uid})`} />
            <circle cx="190" cy="170" r="2.2" fill={`url(#brass-${uid})`} />
            <circle cx="190" cy="180" r="2.2" fill={`url(#brass-${uid})`} />
            {angle === 'back' && (
              <rect
                x="110"
                y="214"
                width="80"
                height="58"
                rx="2"
                fill="none"
                stroke={stitchColor}
                strokeWidth="0.9"
                strokeDasharray="3 2.5"
                opacity="0.7"
              />
            )}
          </g>
        )}

        {silhouette === 'mini-crossbody' && (
          <g>
            {/* Crossbody Strap */}
            <path
              d="M90,204 Q150,90 210,204"
              fill="none"
              stroke={darkTone}
              strokeWidth="6"
              strokeLinecap="round"
            />
            <rect x="85" y="198" width="10" height="10" rx="2" fill={`url(#brass-${uid})`} />
            <rect x="205" y="198" width="10" height="10" rx="2" fill={`url(#brass-${uid})`} />
            {/* Main Box Body */}
            <rect x="78" y="196" width="144" height="118" rx="6" fill={`url(#body-${uid})`} />
            <rect x="78" y="196" width="144" height="118" rx="6" fill={`url(#grain-${uid})`} />
            {angle === 'front' ? (
              <>
                <path
                  d="M78,198 L222,198 L222,236 L150,264 L78,236 Z"
                  fill={shadeHex(colorHex, 8)}
                />
                <path
                  d="M78,198 L222,198 L222,236 L150,264 L78,236 Z"
                  fill={`url(#grain-${uid})`}
                />
                <path
                  d="M84,234 L150,259 L216,234"
                  fill="none"
                  stroke={stitchColor}
                  strokeWidth="0.85"
                  strokeDasharray="3 2.5"
                  opacity="0.65"
                />
                <rect x="140" y="250" width="20" height="24" rx="2.5" fill={`url(#brass-${uid})`} />
              </>
            ) : (
              <line x1="94" y1="234" x2="206" y2="234" stroke={deepTone} strokeWidth="1.2" opacity="0.6" />
            )}
          </g>
        )}

        {silhouette === 'pleated-clutch' && (
          <g>
            {/* Brass Frame Bar */}
            <path
              d="M86,214 Q150,180 214,214"
              fill="none"
              stroke={`url(#brass-${uid})`}
              strokeWidth="7"
              strokeLinecap="round"
            />
            <rect x="141" y="186" width="18" height="9" rx="2" fill={`url(#brass-${uid})`} />
            {/* Gathered Soft Body */}
            <path
              d="M82,216 Q150,192 218,216 Q244,268 228,310 Q150,320 72,310 Q56,268 82,216 Z"
              fill={`url(#body-${uid})`}
            />
            <path
              d="M82,216 Q150,192 218,216 Q244,268 228,310 Q150,320 72,310 Q56,268 82,216 Z"
              fill={`url(#grain-${uid})`}
            />
            {/* Sculptural Pleat Folds */}
            <path d="M114,208 Q104,260 112,312" fill="none" stroke={deepTone} strokeWidth="5" opacity="0.22" strokeLinecap="round" />
            <path d="M140,204 Q138,262 142,314" fill="none" stroke={deepTone} strokeWidth="4" opacity="0.18" strokeLinecap="round" />
            <path d="M168,205 Q172,262 164,314" fill="none" stroke={deepTone} strokeWidth="4.5" opacity="0.2" strokeLinecap="round" />
            <path d="M192,210 Q202,260 190,312" fill="none" stroke={deepTone} strokeWidth="5" opacity="0.22" strokeLinecap="round" />
          </g>
        )}

        {silhouette === 'saddle-bag' && (
          <g>
            <path
              d="M80,200 Q150,86 220,200"
              fill="none"
              stroke={darkTone}
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <circle cx="80" cy="204" r="6" fill="none" stroke={`url(#brass-${uid})`} strokeWidth="3" />
            <circle cx="220" cy="204" r="6" fill="none" stroke={`url(#brass-${uid})`} strokeWidth="3" />
            <path
              d="M78,196 L222,196 L222,238 A72,76 0 0,1 78,238 Z"
              fill={`url(#body-${uid})`}
            />
            <path
              d="M78,196 L222,196 L222,238 A72,76 0 0,1 78,238 Z"
              fill={`url(#grain-${uid})`}
            />
            {angle === 'front' ? (
              <path
                d="M78,196 L222,196 L222,226 A72,48 0 0,1 78,226 Z"
                fill={shadeHex(colorHex, 10)}
              />
            ) : (
              <path
                d="M94,242 L206,242"
                fill="none"
                stroke={deepTone}
                strokeWidth="1.2"
                opacity="0.55"
              />
            )}
          </g>
        )}

        {silhouette === 'raffia-tote' && (
          <g>
            <path
              d="M114,170 C114,86 186,86 186,170"
              fill="none"
              stroke="#3B2C26"
              strokeWidth="8.5"
              strokeLinecap="round"
            />
            <path
              d="M62,172 L238,172 L212,312 L88,312 Z"
              fill={`url(#body-${uid})`}
            />
            <path
              d="M62,172 L238,172 L212,312 L88,312 Z"
              fill={`url(#grain-${uid})`}
            />
            <rect x="60" y="168" width="180" height="8" rx="3" fill="#3B2C26" />
            <rect x="108" y="170" width="12" height="32" rx="4" fill="#3B2C26" />
            <rect x="180" y="170" width="12" height="32" rx="4" fill="#3B2C26" />
          </g>
        )}

        {silhouette === 'evening-minaudiere' && (
          <g>
            {/* Fine Gold Chain Hint */}
            <path
              d="M100,204 Q150,140 200,204"
              fill="none"
              stroke={`url(#brass-${uid})`}
              strokeWidth="2.2"
              strokeDasharray="3 2"
            />
            {/* Sculptural Hard-Shell Clutch */}
            <rect x="52" y="202" width="196" height="106" rx="8" fill={`url(#body-${uid})`} />
            <rect x="52" y="202" width="196" height="106" rx="8" fill={`url(#grain-${uid})`} />
            {/* Thin Burnished Gold Perimeter Trim */}
            <rect
              x="54"
              y="204"
              width="192"
              height="102"
              rx="6"
              fill="none"
              stroke={`url(#brass-${uid})`}
              strokeWidth="2.5"
            />
            {angle === 'front' ? (
              <>
                <rect x="122" y="196" width="56" height="9" rx="3" fill={`url(#brass-${uid})`} />
                <line x1="60" y1="226" x2="240" y2="226" stroke={stitchColor} strokeWidth="0.7" opacity="0.3" />
              </>
            ) : (
              <line x1="68" y1="220" x2="232" y2="220" stroke={brass} strokeWidth="1.2" opacity="0.6" />
            )}
          </g>
        )}

        {silhouette === 'east-west-baguette' && (
          <g>
            {/* Curved Shoulder Strap */}
            <path
              d="M66,228 C66,118 234,118 234,228"
              fill="none"
              stroke={darkTone}
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path
              d="M66,228 C66,118 234,118 234,228"
              fill="none"
              stroke={lightTone}
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.35"
            />
            {/* Elongated East-West Body */}
            <rect x="44" y="218" width="212" height="94" rx="18" fill={`url(#body-${uid})`} />
            <rect x="44" y="218" width="212" height="94" rx="18" fill={`url(#grain-${uid})`} />
            {/* Architectural Gusset Piping */}
            <path
              d="M64,222 Q58,265 66,308 M236,222 Q242,265 234,308"
              fill="none"
              stroke={deepTone}
              strokeWidth="2.5"
              opacity="0.35"
            />
            {angle === 'front' ? (
              <>
                <line x1="70" y1="226" x2="230" y2="226" stroke={`url(#brass-${uid})`} strokeWidth="2.5" />
                <rect x="142" y="223" width="16" height="6" rx="2" fill={`url(#brass-${uid})`} />
              </>
            ) : (
              <rect
                x="88"
                y="246"
                width="124"
                height="40"
                rx="3"
                fill="none"
                stroke={stitchColor}
                strokeWidth="0.9"
                strokeDasharray="3 2.5"
                opacity="0.6"
              />
            )}
          </g>
        )}

        {silhouette === 'bucket-tote' && (
          <g>
            {/* Convertible Strap */}
            <path
              d="M90,180 C90,78 210,78 210,180"
              fill="none"
              stroke="#6E4B35"
              strokeWidth="8"
              strokeLinecap="round"
            />
            {/* Woven Upper Body */}
            <path
              d="M84,174 Q150,188 216,174 L228,300 Q150,322 72,300 Z"
              fill={`url(#body-${uid})`}
            />
            <path
              d="M84,174 Q150,188 216,174 L228,300 Q150,322 72,300 Z"
              fill={`url(#grain-${uid})`}
            />
            {/* Reinforced Leather Base Collar */}
            <path
              d="M74,264 Q150,278 226,264 L228,300 Q150,322 72,300 Z"
              fill={shadeHex(colorHex, -36)}
            />
            {/* Brass Grommets & Drawstring */}
            <circle cx="114" cy="188" r="4" fill="none" stroke={`url(#brass-${uid})`} strokeWidth="2" />
            <circle cx="150" cy="192" r="4" fill="none" stroke={`url(#brass-${uid})`} strokeWidth="2" />
            <circle cx="186" cy="188" r="4" fill="none" stroke={`url(#brass-${uid})`} strokeWidth="2" />
            <path
              d="M92,188 Q150,198 208,188 M150,194 L144,234 M150,194 L158,236"
              fill="none"
              stroke={deepTone}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>
        )}
      </svg>

      {colorName && (
        <span className="absolute bottom-3 left-3 text-[10px] uppercase tracking-[0.16em] text-[#5C534B] font-medium pointer-events-none">
          {colorName}
          {angle === 'back' ? ' · Rear View' : ''}
        </span>
      )}
    </div>
  );
};
