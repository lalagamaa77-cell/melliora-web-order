import React from 'react';

interface AppLogoProps {
  appId: string;
  appName: string;
  size?: number;
  className?: string;
}

/**
 * Ikon logo aplikasi bergaya app icon asli (rounded-square SVG kustom,
 * tanpa gambar eksternal sehingga cepat dan bebas broken link).
 */
export const AppLogo: React.FC<AppLogoProps> = ({
  appId,
  appName,
  size = 52,
  className = '',
}) => {
  const uid = React.useId().replace(/:/g, '');
  const baseClass = `shrink-0 rounded-[14px] shadow-[0_6px_14px_-6px_rgba(47,74,44,0.38)] ring-1 ring-black/8 overflow-hidden ${className}`;

  const renderIcon = () => {
    switch (appId) {
      case 'netflix':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <rect width="64" height="64" fill="#121212" />
            <path d="M18 11H27V53H18V11Z" fill="#B1060F" />
            <path d="M37 11H46V53H37V11Z" fill="#B1060F" />
            <path d="M18 11H27L46 53H37L18 11Z" fill="#E50914" />
          </svg>
        );

      case 'prime-video':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient id={`pv-${uid}`} x1="0" y1="0" x2="64" y2="64">
                <stop offset="0%" stopColor="#1A98FF" />
                <stop offset="100%" stopColor="#0066CC" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill={`url(#pv-${uid})`} />
            <text
              x="32"
              y="26"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="Quicksand, sans-serif"
              fontSize="13.5"
              fontWeight="700"
            >
              prime
            </text>
            <text
              x="32"
              y="40"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="Quicksand, sans-serif"
              fontSize="13.5"
              fontWeight="700"
            >
              video
            </text>
            <path
              d="M17 45.5C25 51.5 39 51.5 47 45.5"
              stroke="#FFFFFF"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M44 43.2L48.5 44.5L46.8 49"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );

      case 'vidio-platinum':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient id={`vd-${uid}`} x1="0" y1="0" x2="64" y2="64">
                <stop offset="0%" stopColor="#FF1F5A" />
                <stop offset="100%" stopColor="#DC0048" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill={`url(#vd-${uid})`} />
            <path
              d="M15 24C16.5 19 22 18 24.5 22.5L28 38C31 31 37 22 41 19.5C45 17 50 19.5 48.5 24.5C46 33 36 46 28 49.5C24 51 20 48.5 19 44L15 24Z"
              fill="#FFFFFF"
            />
            <circle cx="43.5" cy="24" r="3.5" fill="#FF1F5A" />
          </svg>
        );

      case 'disney-plus':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient id={`ds-${uid}`} x1="0" y1="0" x2="64" y2="64">
                <stop offset="0%" stopColor="#091E3A" />
                <stop offset="55%" stopColor="#0D4F63" />
                <stop offset="100%" stopColor="#148F8A" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill={`url(#ds-${uid})`} />
            <path
              d="M14 27C22 15 41 14 49 24"
              stroke="#7BF0FF"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <text
              x="32"
              y="39"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="Quicksand, sans-serif"
              fontSize="12.5"
              fontWeight="700"
            >
              Disney+
            </text>
            <text
              x="32"
              y="50"
              textAnchor="middle"
              fill="#B9F6FF"
              fontFamily="Quicksand, sans-serif"
              fontSize="8.5"
              fontWeight="700"
              letterSpacing="0.5"
            >
              HOTSTAR
            </text>
          </svg>
        );

      case 'viu':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient id={`vu-${uid}`} x1="0" y1="0" x2="64" y2="64">
                <stop offset="0%" stopColor="#FFD21E" />
                <stop offset="100%" stopColor="#FFB300" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill={`url(#vu-${uid})`} />
            <circle
              cx="32"
              cy="32"
              r="19"
              stroke="#FFFFFF"
              strokeWidth="4.2"
            />
            <path
              d="M27 23L41 32L27 41"
              stroke="#FFFFFF"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );

      case 'hbo-max':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <rect width="64" height="64" fill="#FFFFFF" />
            <text
              x="32"
              y="29"
              textAnchor="middle"
              fill="#0A0A0A"
              fontFamily="Arial Black, sans-serif"
              fontSize="19"
              fontWeight="900"
              letterSpacing="-1"
            >
              HBO
            </text>
            <text
              x="32"
              y="47"
              textAnchor="middle"
              fill="#0A0A0A"
              fontFamily="Quicksand, sans-serif"
              fontSize="18"
              fontWeight="700"
              letterSpacing="-0.5"
            >
              max
            </text>
          </svg>
        );

      case 'iqiyi':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <rect width="64" height="64" fill="#00CC44" />
            <text
              x="32"
              y="38"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="Quicksand, sans-serif"
              fontSize="18"
              fontWeight="700"
              letterSpacing="-0.3"
            >
              iQIYI
            </text>
          </svg>
        );

      case 'wetv':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <rect width="64" height="64" fill="#FFFFFF" />
            <path d="M21 15L47 28L21 41V15Z" fill="#00A6FF" />
            <path d="M21 15L36 22.5L21 30V15Z" fill="#6AD11C" />
            <path d="M21 26L33 32L21 38V26Z" fill="#FF8C00" />
            <circle cx="29.5" cy="28" r="2.2" fill="#FFFFFF" />
            <text
              x="32"
              y="54"
              textAnchor="middle"
              fill="#1E293B"
              fontFamily="Quicksand, sans-serif"
              fontSize="12"
              fontWeight="700"
            >
              WeTV
            </text>
          </svg>
        );

      case 'youku':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <rect width="64" height="64" fill="#FFFFFF" />
            <path
              d="M21 16L43 27.5"
              stroke="#FF3C5F"
              strokeWidth="7.5"
              strokeLinecap="round"
            />
            <path
              d="M21 39L43 27.5"
              stroke="#00B2FF"
              strokeWidth="7.5"
              strokeLinecap="round"
            />
            <circle cx="21" cy="27.5" r="3.5" fill="#FFBA00" />
            <text
              x="32"
              y="54"
              textAnchor="middle"
              fill="#1E293B"
              fontFamily="Quicksand, sans-serif"
              fontSize="10.5"
              fontWeight="700"
              letterSpacing="0.5"
            >
              YOUKU
            </text>
          </svg>
        );

      case 'loklok':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient id={`lk-${uid}`} x1="0" y1="0" x2="64" y2="64">
                <stop offset="0%" stopColor="#6D28D9" />
                <stop offset="100%" stopColor="#D946EF" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill={`url(#lk-${uid})`} />
            <text
              x="32"
              y="36"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="Quicksand, sans-serif"
              fontSize="12.5"
              fontWeight="700"
              letterSpacing="0.4"
            >
              LOKLOK
            </text>
            <rect x="20" y="42" width="24" height="3" rx="1.5" fill="#FDE047" />
          </svg>
        );

      case 'bstation':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient id={`bs-${uid}`} x1="0" y1="0" x2="64" y2="64">
                <stop offset="0%" stopColor="#35BAFF" />
                <stop offset="100%" stopColor="#0C8CF0" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill={`url(#bs-${uid})`} />
            <path
              d="M21 15L27 21M43 15L37 21"
              stroke="#FFFFFF"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <rect x="13" y="21" width="38" height="27" rx="8" fill="#FFFFFF" />
            <rect x="21" y="29" width="7" height="3.2" rx="1.6" fill="#0C8CF0" />
            <rect x="36" y="29" width="7" height="3.2" rx="1.6" fill="#0C8CF0" />
            <path
              d="M26 37.5C28 40 31 40 32 37.5C33 40 36 40 38 37.5"
              stroke="#0C8CF0"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        );

      case 'crunchyroll':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <rect width="64" height="64" fill="#FFFFFF" />
            <circle cx="32" cy="32" r="21" fill="#F47521" />
            <circle cx="36" cy="34" r="14.5" fill="#FFFFFF" />
            <circle cx="38" cy="34" r="10.5" fill="#F47521" />
            <circle cx="42" cy="30" r="3.4" fill="#FFFFFF" />
          </svg>
        );

      case 'viki':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient id={`vk-${uid}`} x1="0" y1="0" x2="64" y2="64">
                <stop offset="0%" stopColor="#1DA1FF" />
                <stop offset="100%" stopColor="#0277D4" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill={`url(#vk-${uid})`} />
            <text
              x="32"
              y="34"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="Quicksand, sans-serif"
              fontSize="18"
              fontWeight="700"
              letterSpacing="0.8"
            >
              VIKI
            </text>
            <text
              x="32"
              y="46"
              textAnchor="middle"
              fill="#E0F2FE"
              fontFamily="Quicksand, sans-serif"
              fontSize="8.5"
              fontWeight="700"
            >
              Rakuten
            </text>
          </svg>
        );

      case 'spotify':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <rect width="64" height="64" fill="#121212" />
            <circle cx="32" cy="32" r="22" fill="#1DB954" />
            <path
              d="M20 26C28 23.2 38.5 23.8 45.5 27.5"
              stroke="#121212"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M22 33.5C29 31.2 37.5 31.8 43.2 35"
              stroke="#121212"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M24 40.5C29.5 38.8 36 39.2 40.5 41.8"
              stroke="#121212"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        );

      case 'canva':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient id={`cv-${uid}`} x1="0" y1="0" x2="64" y2="64">
                <stop offset="0%" stopColor="#00C4CC" />
                <stop offset="55%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#7D2AE8" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill={`url(#cv-${uid})`} />
            <text
              x="32"
              y="38"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="Caveat Brush, cursive"
              fontSize="23"
              fontStyle="italic"
            >
              Canva
            </text>
          </svg>
        );

      case 'capcut':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <rect width="64" height="64" fill="#FFFFFF" />
            <path
              d="M14 21L49 38L44 43L14 28V21Z"
              fill="#111111"
            />
            <path
              d="M14 43L49 26L44 21L14 36V43Z"
              fill="#111111"
            />
            <path
              d="M14 20H41L46 25H14V20Z"
              fill="#111111"
            />
            <path
              d="M14 39H46L41 44H14V39Z"
              fill="#111111"
            />
            <rect x="20" y="25" width="16" height="14" fill="#FFFFFF" />
            <path
              d="M17 25L39 39"
              stroke="#111111"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d="M17 39L39 25"
              stroke="#111111"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
          </svg>
        );

      case 'picsart':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient id={`pa-${uid}`} x1="0" y1="64" x2="64" y2="0">
                <stop offset="0%" stopColor="#EC1E79" />
                <stop offset="50%" stopColor="#9C27B0" />
                <stop offset="100%" stopColor="#2EC5FF" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill={`url(#pa-${uid})`} />
            <circle cx="33" cy="27" r="14" stroke="#FFFFFF" strokeWidth="6" />
            <path
              d="M21 27V50"
              stroke="#FFFFFF"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
          </svg>
        );

      case 'alight-motion':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <rect width="64" height="64" fill="#13191D" />
            <path d="M16 14L48 32L16 50V14Z" fill="#00E5B8" fillOpacity="0.9" />
            <path d="M16 20L39 32L16 44V20Z" fill="#329DFF" />
            <path d="M22 25L35 32L22 39V25Z" fill="#C4F82A" />
          </svg>
        );

      case 'claude-ai':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <rect width="64" height="64" fill="#FFFFFF" />
            <g stroke="#D97757" strokeWidth="3.2" strokeLinecap="round">
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(
                (angle) => (
                  <line
                    key={angle}
                    x1="32"
                    y1="26"
                    x2="32"
                    y2={angle % 60 === 0 ? '11' : '14'}
                    transform={`rotate(${angle} 32 26)`}
                  />
                )
              )}
            </g>
            <circle cx="32" cy="26" r="4.5" fill="#D97757" />
            <text
              x="32"
              y="53"
              textAnchor="middle"
              fill="#573B2E"
              fontFamily="Quicksand, sans-serif"
              fontSize="10.5"
              fontWeight="700"
            >
              Claude
            </text>
          </svg>
        );

      case 'gpt-plus':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <rect width="64" height="64" fill="#FFFFFF" />
            <g
              stroke="#141414"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              transform="translate(32 32)"
            >
              {[0, 60, 120, 180, 240, 300].map((angle) => (
                <path
                  key={angle}
                  d="M0 -8 C6 -16 15 -12 13 -3 C12 3 5 7 0 6"
                  transform={`rotate(${angle})`}
                />
              ))}
            </g>
          </svg>
        );

      case 'quillbot':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <rect width="64" height="64" fill="#FFFFFF" />
            <circle
              cx="32"
              cy="32"
              r="18"
              stroke="#3B9C60"
              strokeWidth="4.8"
            />
            <path
              d="M27 32C27 25 32 20 39 20C39 27 34 33 27 33"
              fill="#3B9C60"
            />
            <path
              d="M36 36L46 46"
              stroke="#3B9C60"
              strokeWidth="4.8"
              strokeLinecap="round"
            />
          </svg>
        );

      case 'deepl':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <rect width="64" height="64" fill="#0F2B46" />
            <path
              d="M17 19L33 12L49 24L33 50L17 34L17 19Z"
              stroke="#FFFFFF"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path
              d="M17 19L41 36M33 12L29 36M49 24L25 40"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="33" cy="24" r="2.2" fill="#FFFFFF" />
          </svg>
        );

      case 'get-contact':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <rect width="64" height="64" fill="#FFFFFF" />
            <path
              d="M23 14C25 14 27 16 28 19L29 24C29 25.5 28 27 26.5 28L24.5 29.5C27 34 30 37 34.5 39.5L36 37.5C37 36 38.5 35 40 35L45 36C48 37 50 39 50 41C50 46 45 50 40 50C26 50 14 38 14 24C14 19 18 14 23 14Z"
              fill="#008BFF"
            />
            <path
              d="M36 16C42 16 48 22 48 28"
              stroke="#00C4FF"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>
        );

      case 'scribd':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <rect width="64" height="64" fill="#1E7B57" />
            <path
              d="M19 17H13V47H19M45 17H51V47H45"
              stroke="#FFFFFF"
              strokeWidth="3.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="32"
              y="42"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="Quicksand, sans-serif"
              fontSize="29"
              fontWeight="700"
            >
              S
            </text>
          </svg>
        );

      case 'ilovepdf':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <rect width="64" height="64" fill="#FFFFFF" />
            <rect
              x="6"
              y="6"
              width="52"
              height="52"
              rx="10"
              stroke="#1E1E1E"
              strokeWidth="2.8"
            />
            <text
              x="21"
              y="29"
              textAnchor="middle"
              fill="#111111"
              fontFamily="Quicksand, sans-serif"
              fontSize="16"
              fontWeight="700"
            >
              I
            </text>
            <path
              d="M39 20C36.5 16.5 31.5 18 31.5 22C31.5 26 39 30 39 30C39 30 46.5 26 46.5 22C46.5 18 41.5 16.5 39 20Z"
              fill="#E53935"
            />
            <text
              x="32"
              y="48"
              textAnchor="middle"
              fill="#111111"
              fontFamily="Quicksand, sans-serif"
              fontSize="15"
              fontWeight="700"
              letterSpacing="0.5"
            >
              PDF
            </text>
          </svg>
        );

      case 'duolingo-super':
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <rect width="64" height="64" fill="#58CC02" />
            <path
              d="M15 26C15 16 21 12 27 16C29 14 35 14 37 16C43 12 49 16 49 26V40C49 47 42 52 32 52C22 52 15 47 15 40V26Z"
              fill="#78DB2A"
            />
            <circle cx="24" cy="30" r="8.5" fill="#FFFFFF" />
            <circle cx="40" cy="30" r="8.5" fill="#FFFFFF" />
            <circle cx="25.5" cy="30" r="4" fill="#1F2937" />
            <circle cx="38.5" cy="30" r="4" fill="#1F2937" />
            <circle cx="24" cy="28" r="1.4" fill="#FFFFFF" />
            <circle cx="37" cy="28" r="1.4" fill="#FFFFFF" />
            <path
              d="M27.5 38L32 43.5L36.5 38C34.5 35.5 29.5 35.5 27.5 38Z"
              fill="#FFB800"
            />
          </svg>
        );

      default:
        return (
          <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <rect width="64" height="64" fill="#FFD95A" />
            <text
              x="32"
              y="41"
              textAnchor="middle"
              fill="#2F4A2C"
              fontFamily="Fraunces, Georgia, serif"
              fontSize="26"
              fontWeight="700"
            >
              {appName.charAt(0)}
            </text>
          </svg>
        );
    }
  };

  return (
    <div
      className={baseClass}
      style={{ width: size, height: size }}
      aria-label={`Logo ${appName}`}
    >
      {renderIcon()}
    </div>
  );
};
