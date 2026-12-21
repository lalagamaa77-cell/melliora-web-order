import React from 'react';

interface SunflowerIconProps {
  className?: string;
  size?: number;
  spinPetals?: boolean;
  withLeaves?: boolean;
}

/**
 * Ilustrasi SVG bunga matahari kustom Melliora.
 * Tidak bergantung pada gambar eksternal.
 */
export const SunflowerSvg: React.FC<SunflowerIconProps> = ({
  className = '',
  size = 48,
  spinPetals = false,
  withLeaves = false,
}) => {
  const uid = React.useId().replace(/:/g, '');
  const backPetalAngles = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
  const frontPetalAngles = [15, 45, 75, 105, 135, 165, 195, 225, 255, 285, 315, 345];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`petal-outer-${uid}`} x1="60" y1="6" x2="60" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE97F" />
          <stop offset="65%" stopColor="#FFD23F" />
          <stop offset="100%" stopColor="#E69E19" />
        </linearGradient>
        <linearGradient id={`petal-inner-${uid}`} x1="60" y1="12" x2="60" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0A0" />
          <stop offset="60%" stopColor="#FFD95A" />
          <stop offset="100%" stopColor="#F1A81C" />
        </linearGradient>
        <radialGradient id={`center-${uid}`} cx="50%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#7C4D27" />
          <stop offset="65%" stopColor="#4F2D15" />
          <stop offset="100%" stopColor="#351C0B" />
        </radialGradient>
        <linearGradient id={`leaf-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#93CA7C" />
          <stop offset="100%" stopColor="#5C9448" />
        </linearGradient>
      </defs>

      {withLeaves && (
        <g>
          <path
            d="M36 86 C16 90 10 108 18 114 C30 112 42 100 44 88 Z"
            fill={`url(#leaf-${uid})`}
          />
          <path
            d="M84 86 C104 90 110 108 102 114 C90 112 78 100 76 88 Z"
            fill={`url(#leaf-${uid})`}
          />
        </g>
      )}

      <g className={spinPetals ? 'animate-spin-petals' : undefined}>
        {/* Back petal ring */}
        <g>
          {backPetalAngles.map((angle) => (
            <ellipse
              key={`b-${angle}`}
              cx="60"
              cy="28"
              rx="8.5"
              ry="20"
              fill={`url(#petal-outer-${uid})`}
              transform={`rotate(${angle} 60 60)`}
            />
          ))}
        </g>

        {/* Front petal ring */}
        <g>
          {frontPetalAngles.map((angle) => (
            <ellipse
              key={`f-${angle}`}
              cx="60"
              cy="31"
              rx="7.5"
              ry="18"
              fill={`url(#petal-inner-${uid})`}
              transform={`rotate(${angle} 60 60)`}
            />
          ))}
        </g>
      </g>

      {/* Center disk */}
      <circle cx="60" cy="60" r="22" fill={`url(#center-${uid})`} />
      <circle cx="60" cy="60" r="22" stroke="#D98B17" strokeWidth="1.5" strokeOpacity="0.45" />

      {/* Seed speckles */}
      <g fill="#FFE28A" fillOpacity="0.42">
        <circle cx="52" cy="52" r="1.4" />
        <circle cx="60" cy="49" r="1.3" />
        <circle cx="68" cy="53" r="1.4" />
        <circle cx="50" cy="61" r="1.2" />
        <circle cx="58" cy="57" r="1.6" />
        <circle cx="65" cy="60" r="1.3" />
        <circle cx="71" cy="62" r="1.2" />
        <circle cx="54" cy="68" r="1.4" />
        <circle cx="62" cy="66" r="1.5" />
        <circle cx="67" cy="70" r="1.2" />
        <circle cx="58" cy="73" r="1.1" />
      </g>
    </svg>
  );
};

export const SunflowerDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 py-2 ${className}`} aria-hidden="true">
    <span className="h-[1.5px] flex-1 max-w-[140px] rounded-full bg-gradient-to-r from-transparent via-[#7DB86A]/55 to-[#7DB86A]/80" />
    <SunflowerSvg size={30} withLeaves className="shrink-0 drop-shadow-sm" />
    <span className="h-[1.5px] flex-1 max-w-[140px] rounded-full bg-gradient-to-l from-transparent via-[#7DB86A]/55 to-[#7DB86A]/80" />
  </div>
);

/** Small decorative floating petal */
const PetalShape: React.FC<{ color: string; size: number }> = ({ color, size }) => (
  <svg width={size} height={size * 1.4} viewBox="0 0 18 26" fill="none" aria-hidden="true">
    <path
      d="M9 0 C15 6 18 14 9 26 C0 14 3 6 9 0 Z"
      fill={color}
      fillOpacity="0.72"
    />
  </svg>
);

const FALLING_ITEMS = [
  { left: '6%', delay: '0s', duration: '15s', size: 13, color: '#FFD95A' },
  { left: '19%', delay: '3.5s', duration: '18s', size: 11, color: '#7DB86A' },
  { left: '34%', delay: '7s', duration: '16s', size: 14, color: '#FFE882' },
  { left: '52%', delay: '1.8s', duration: '19s', size: 10, color: '#A3D18E' },
  { left: '68%', delay: '5.2s', duration: '17s', size: 13, color: '#FFD95A' },
  { left: '83%', delay: '9s', duration: '20s', size: 12, color: '#7DB86A' },
  { left: '93%', delay: '4s', duration: '16.5s', size: 11, color: '#FFE472' },
];

/** Background ambien: bunga matahari kecil melayang + kelopak/daun jatuh pelan */
export const AmbientSunflowerLayer: React.FC<{ sunflowerBackdropImage?: string }> = ({
  sunflowerBackdropImage,
}) => (
  <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
    {/* Subtle watercolor sunflower accents from user attachment */}
    {sunflowerBackdropImage && (
      <>
        <img
          src={sunflowerBackdropImage}
          alt=""
          referrerPolicy="no-referrer"
          className="hidden md:block fixed -right-16 top-12 w-72 h-auto opacity-30 mix-blend-multiply rounded-3xl select-none"
        />
        <img
          src={sunflowerBackdropImage}
          alt=""
          referrerPolicy="no-referrer"
          className="hidden md:block fixed -left-20 bottom-6 w-64 h-auto opacity-25 mix-blend-multiply rounded-3xl select-none scale-x-[-1]"
        />
      </>
    )}

    {/* Small floating SVG sunflowers */}
    <div className="hidden sm:block absolute left-[4%] top-[18%] opacity-45 animate-float-bob">
      <SunflowerSvg size={42} withLeaves />
    </div>
    <div
      className="hidden sm:block absolute right-[5%] top-[42%] opacity-40 animate-float-bob"
      style={{ animationDelay: '2.2s', animationDuration: '8.5s' }}
    >
      <SunflowerSvg size={36} />
    </div>
    <div
      className="hidden md:block absolute left-[7%] top-[72%] opacity-40 animate-float-bob"
      style={{ animationDelay: '4s', animationDuration: '9s' }}
    >
      <SunflowerSvg size={32} withLeaves />
    </div>

    {/* Gentle falling petals & leaves */}
    {FALLING_ITEMS.map((item, idx) => (
      <div
        key={idx}
        className="petal-particle absolute -top-10 animate-petal-fall"
        style={{
          left: item.left,
          animationDelay: item.delay,
          animationDuration: item.duration,
        }}
      >
        <PetalShape color={item.color} size={item.size} />
      </div>
    ))}
  </div>
);
