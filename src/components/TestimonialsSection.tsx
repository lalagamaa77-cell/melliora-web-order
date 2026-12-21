import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Send } from 'lucide-react';
import { STORE_CONFIG } from '../config';
import { SunflowerDivider, SunflowerSvg } from './SunflowerSvg';

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      id="testimoni"
      className="relative z-10 mx-auto max-w-4xl scroll-mt-24 px-4 py-8 sm:px-6 sm:py-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="glass-cream-strong relative overflow-hidden rounded-[2rem] px-6 py-8 text-center sm:px-10 sm:py-10"
      >
        <div
          className="pointer-events-none absolute -right-4 -top-4 opacity-75 animate-sway"
          aria-hidden="true"
        >
          <SunflowerSvg size={58} withLeaves />
        </div>
        <div
          className="pointer-events-none absolute -bottom-4 -left-4 opacity-65 animate-sway"
          style={{ animationDelay: '1.8s' }}
          aria-hidden="true"
        >
          <SunflowerSvg size={48} />
        </div>

        <div className="relative z-10">
          <p className="text-xs font-bold tracking-wide text-[#46783A] sm:text-sm">
            Bukti Order
          </p>
          <h2 className="mt-0.5 font-display text-[clamp(2rem,5vw,2.9rem)] font-bold leading-tight text-[#2F4A2C]">
            Testimoni Pembeli
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm font-semibold text-[#2F4A2C]/85 sm:text-base">
            Semua bukti order & chat pembeli bisa langsung cek di channel
            Telegram{' '}
            <span className="font-bold text-[#46783A]">
              {STORE_CONFIG.telegramProofHandle}
            </span>
            .
          </p>

          <div className="mt-6 flex justify-center">
            <a
              href={STORE_CONFIG.telegramProofUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 items-center gap-2.5 rounded-full bg-[#FFD95A] px-7 text-sm font-bold text-[#2F4A2C] shadow-[0_10px_24px_-10px_rgba(184,134,11,0.5)] ring-1 ring-[#2F4A2C]/15 transition-transform hover:-translate-y-0.5 hover:bg-[#FFCE33] active:translate-y-0 sm:px-9 sm:text-base"
            >
              <Send className="h-4 w-4 shrink-0" />
              <span>Lihat semua testimoni di Telegram</span>
              <ExternalLink className="h-4 w-4 shrink-0 opacity-75" />
            </a>
          </div>
        </div>
      </motion.div>

      <div className="mt-12">
        <SunflowerDivider />
      </div>
    </section>
  );
};
