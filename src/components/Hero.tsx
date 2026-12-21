import React, { useState } from 'react';
import { ArrowDown, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { STORE_CONFIG, getWhatsappUrl } from '../config';
import { SunflowerDivider, SunflowerSvg } from './SunflowerSvg';

export const Hero: React.FC = () => {
  const [bannerError, setBannerError] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const titleLetters = Array.from(STORE_CONFIG.storeName);

  return (
    <section
      id="top"
      className="relative z-10 mx-auto max-w-6xl px-4 pb-6 pt-8 sm:px-6 sm:pt-12 lg:pt-14"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left column: Cute retro TV / text screen card for high legibility */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-xl lg:col-span-6 lg:max-w-none"
        >
          {/* Decorative mini TV antennas at top center */}
          <div
            className="pointer-events-none mx-auto -mb-1 flex h-6 w-20 items-end justify-center gap-3"
            aria-hidden="true"
          >
            <span className="h-6 w-1 origin-bottom -rotate-[28deg] rounded-full bg-[#46783A]/75" />
            <span className="h-6 w-1 origin-bottom rotate-[28deg] rounded-full bg-[#46783A]/75" />
          </div>

          {/* Outer cream TV bezel */}
          <div className="glass-cream-strong relative rounded-[2.2rem] p-4 shadow-[0_16px_40px_-14px_rgba(47,74,44,0.28)] ring-2 ring-[#7DB86A]/45 sm:p-5">
            {/* Top bezel bar */}
            <div className="mb-3 flex items-center justify-between px-1">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-[#FFD95A] ring-1 ring-[#2F4A2C]/20" />
                <span className="h-3 w-3 rounded-full bg-[#7DB86A] ring-1 ring-[#2F4A2C]/20" />
                <span className="h-3 w-3 rounded-full bg-[#CDE7B0] ring-1 ring-[#2F4A2C]/20" />
              </div>
              <span className="text-[11px] font-bold tracking-wider text-[#46783A]">
                Order langsung via WhatsApp
              </span>
            </div>

            {/* Inner dark forest TV display screen so glowing Melliora text pops */}
            <div className="relative overflow-hidden rounded-[1.5rem] bg-[radial-gradient(circle_at_50%_35%,#3C6635_0%,#243D20_72%,#1B2F18_100%)] px-4 py-7 text-center shadow-inner ring-2 ring-[#46783A]/45 sm:px-6 sm:py-8">
              {/* Subtle screen gloss highlight */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent"
                aria-hidden="true"
              />

              {/* Playful colorful bold rounded title (Baloo 2) */}
              <h1
                className="relative font-display font-extrabold text-[clamp(3.35rem,10.5vw,5.15rem)] leading-[1.02] tracking-[0.01em]"
                aria-label={STORE_CONFIG.storeName}
              >
                <span
                  className="inline-flex items-end justify-center"
                  aria-hidden="true"
                >
                  {titleLetters.map((letter, idx) => {
                    const letterColors = [
                      '#FFE066', // M - sunflower yellow
                      '#FFB5C8', // e - cute pastel pink
                      '#BDF27F', // l - fresh lime green
                      '#8CE0FF', // l - sky blue
                      '#FFD066', // i - warm honey
                      '#FFF3B0', // o - butter cream
                      '#FFA97A', // r - soft peach
                      '#C9F299', // a - sage mint
                    ];
                    const color = letterColors[idx % letterColors.length];
                    return (
                      <motion.span
                        key={`${letter}-${idx}`}
                        className="melliora-hero-letter inline-block"
                        style={{ color }}
                        initial={{ y: 18, opacity: 0, scale: 0.9 }}
                        animate={{
                          y: [0, -5, 0],
                          opacity: 1,
                          scale: 1,
                        }}
                        transition={{
                          opacity: { delay: idx * 0.05, duration: 0.35 },
                          scale: { delay: idx * 0.05, duration: 0.35 },
                          y: {
                            delay: 0.35 + idx * 0.08,
                            duration: 2.8,
                            repeat: Infinity,
                            repeatDelay: 1.8,
                            ease: 'easeInOut',
                          },
                        }}
                      >
                        {letter}
                      </motion.span>
                    );
                  })}
                </span>
              </h1>

              {/* Subtle golden hand-drawn underline accent */}
              <svg
                className="mx-auto mt-1.5 h-3 w-36 text-[#FFD95A] sm:w-44"
                viewBox="0 0 180 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 10C48 2 132 2 174 9"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>

              {/* Tagline inside screen */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="relative mx-auto mt-2.5 max-w-md text-balance text-base font-semibold text-[#FFFBEA]/95 sm:text-lg"
              >
                {STORE_CONFIG.tagline}
              </motion.p>
            </div>

            {/* Bottom control panel on cream bezel */}
            <div className="mt-4 flex flex-col items-center text-center">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="max-w-lg text-sm font-semibold leading-relaxed text-[#2F4A2C]/90 sm:text-base"
              >
                {STORE_CONFIG.subtitle}
              </motion.p>

              {/* Primary CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.45 }}
                className="mt-5 flex flex-wrap items-center justify-center gap-3"
              >
                <a
                  href="#pricelist"
                  className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full bg-[#46783A] px-6 text-sm font-bold text-[#FFFBEA] shadow-[0_8px_18px_-6px_rgba(70,120,58,0.55)] transition-transform hover:-translate-y-0.5 hover:bg-[#3A6630] active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F4A2C] focus-visible:ring-offset-2 sm:text-base"
                >
                  <span>Lihat Pricelist</span>
                  <ArrowDown className="h-4 w-4" />
                </a>

                <a
                  href={getWhatsappUrl(
                    'Halo Melliora 🌻, aku mau tanya-tanya pricelist ya!'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full bg-[#FFD95A] px-6 text-sm font-bold text-[#2F4A2C] shadow-[0_8px_18px_-8px_rgba(184,134,11,0.45)] ring-1 ring-[#2F4A2C]/12 transition-transform hover:-translate-y-0.5 hover:bg-[#FFCE33] active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#46783A] focus-visible:ring-offset-2 sm:text-base"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat WhatsApp</span>
                </a>
              </motion.div>

              {/* Quiet metadata line */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.62, duration: 0.5 }}
                className="mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs font-bold text-[#46783A]"
              >
                <span>26 Aplikasi Premium</span>
                <span aria-hidden="true">·</span>
                <span>5 Kategori Lengkap</span>
                <span aria-hidden="true">·</span>
                <span>Testimoni di Telegram</span>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Right column: Scrapbook banner & sunflower showcase */}
        <motion.div
          initial={{ opacity: 0, y: 18, rotate: 1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-xl lg:col-span-6 lg:max-w-none"
        >
          {/* Decorative swaying & spinning sunflower top-right */}
          <div className="pointer-events-none absolute -right-4 -top-7 z-20 animate-sway sm:-right-6 sm:-top-9">
            <SunflowerSvg
              size={72}
              spinPetals
              withLeaves
              className="drop-shadow-md sm:h-20 sm:w-20"
            />
          </div>

          {/* Decorative small sunflower bottom-left */}
          <div
            className="pointer-events-none absolute -bottom-5 -left-4 z-20 animate-sway"
            style={{ animationDelay: '1.6s', animationDuration: '6.5s' }}
          >
            <SunflowerSvg size={50} withLeaves className="drop-shadow-md" />
          </div>

          {/* Scrapbook polaroid frame */}
          <div className="glass-cream-strong relative rounded-[2rem] p-3 pb-5 sm:p-4 sm:pb-6">
            {/* Washi tape top center */}
            <div
              className="washi-tape pointer-events-none absolute -top-3 left-1/2 z-10 h-6 w-28 -translate-x-1/2 -rotate-2 rounded-sm"
              aria-hidden="true"
            />

            {/* Main hero banner image (user attachment IMG_9876) */}
            <div className="relative overflow-hidden rounded-[1.35rem] bg-[#FFF3B0]">
              {!bannerError ? (
                <img
                  src={STORE_CONFIG.heroBanner}
                  alt="Banner toko aplikasi premium Melliora bertema scrapbook kuning dan hijau"
                  referrerPolicy="no-referrer"
                  onError={() => setBannerError(true)}
                  className="aspect-[3/1] w-full object-cover object-center sm:aspect-[2.9/1]"
                />
              ) : (
                <div className="flex aspect-[3/1] w-full flex-col items-center justify-center bg-gradient-to-br from-[#FFF3B0] via-[#FFD95A] to-[#CDE7B0] p-6 text-center">
                  <SunflowerSvg size={56} withLeaves />
                  <p className="mt-2 font-display text-3xl text-[#2F4A2C]">
                    Welcome to {STORE_CONFIG.storeName}
                  </p>
                </div>
              )}
            </div>

            {/* Bottom polaroid caption bar with Melliora avatar (user attachment IMG_9875) */}
            <div className="mt-4 flex items-center gap-3.5 px-1">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-[#FFF3B0] ring-2 ring-[#FFD95A] shadow-sm sm:h-16 sm:w-16">
                {!avatarError ? (
                  <img
                    src={STORE_CONFIG.storeAvatar}
                    alt="Foto profil Melliora"
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#FFF3B0]">
                    <SunflowerSvg size={32} />
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-display text-xl leading-tight text-[#2F4A2C] sm:text-2xl">
                  Welcome to My Sunshine!
                </p>
                <p className="truncate text-xs font-semibold text-[#46783A] sm:text-sm">
                  WhatsApp {STORE_CONFIG.whatsappDisplay} · @melliorastore
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mt-10 sm:mt-12">
        <SunflowerDivider />
      </div>
    </section>
  );
};
