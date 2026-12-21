import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, MessageCircle, Send } from 'lucide-react';
import { STORE_CONFIG, getTwitterUrl, getWhatsappUrl } from '../config';
import { SunflowerSvg } from './SunflowerSvg';

export const ContactAndFooter: React.FC = () => {
  const [avatarError, setAvatarError] = useState(false);

  return (
    <>
      {/* Contact Section */}
      <section
        id="kontak"
        className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="glass-cream-strong relative overflow-hidden rounded-[2.25rem] p-6 text-center sm:p-10"
        >
          {/* Decorative corner sunflowers */}
          <div
            className="pointer-events-none absolute -right-5 -top-5 opacity-70 animate-sway"
            aria-hidden="true"
          >
            <SunflowerSvg size={68} withLeaves />
          </div>
          <div
            className="pointer-events-none absolute -bottom-5 -left-5 opacity-60 animate-sway"
            style={{ animationDelay: '2s' }}
            aria-hidden="true"
          >
            <SunflowerSvg size={60} />
          </div>

          <div className="relative z-10 mx-auto max-w-2xl">
            <div className="mx-auto mb-4 h-20 w-20 overflow-hidden rounded-[1.5rem] bg-[#FFF3B0] ring-3 ring-[#FFD95A] shadow-md">
              {!avatarError ? (
                <img
                  src={STORE_CONFIG.storeAvatar}
                  alt="Melliora Store"
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <SunflowerSvg size={44} withLeaves />
                </div>
              )}
            </div>

            <p className="text-xs font-bold tracking-wide text-[#46783A] sm:text-sm">
              Kontak
            </p>
            <h2 className="mt-0.5 font-display text-[clamp(2rem,5vw,3rem)] font-bold leading-tight text-[#2F4A2C]">
              Mau Order?
            </h2>
            <p className="mx-auto mt-1.5 max-w-md text-sm font-semibold text-[#2F4A2C]/80 sm:text-base">
              Langsung chat WA atau mampir ke akun X & Telegram buat cek bukti
              order.
            </p>

            {/* Primary WhatsApp & Telegram buttons */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={getWhatsappUrl(
                  'Halo Melliora 🌻, aku mau order aplikasi premium!'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#46783A] px-6 text-sm font-bold text-[#FFFBEA] shadow-md transition-transform hover:-translate-y-0.5 hover:bg-[#3A6630] active:translate-y-0"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp · {STORE_CONFIG.whatsappDisplay}</span>
              </a>

              <a
                href={STORE_CONFIG.telegramProofUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#FFD95A] px-6 text-sm font-bold text-[#2F4A2C] ring-1 ring-[#2F4A2C]/15 transition-transform hover:-translate-y-0.5 hover:bg-[#FFCE33] active:translate-y-0"
              >
                <Send className="h-4 w-4" />
                <span>Testimoni {STORE_CONFIG.telegramProofHandle}</span>
              </a>
            </div>

            {/* 4 Twitter/X account buttons */}
            <div className="mt-7 border-t border-[#7DB86A]/25 pt-6">
              <p className="mb-3 text-xs font-bold tracking-wide text-[#2F4A2C]/70">
                Akun Twitter / X Resmi Melliora
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {STORE_CONFIG.twitterAccounts.map((handle) => (
                  <a
                    key={handle}
                    href={getTwitterUrl(handle)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#FFFBEA] px-4 text-xs font-bold text-[#2F4A2C] ring-1 ring-[#7DB86A]/35 transition-all hover:-translate-y-0.5 hover:bg-[#CDE7B0]/60 sm:text-sm"
                  >
                    <span>@{handle}</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#7DB86A]/25 bg-[#FFFBEA]/80 px-4 py-8 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-2.5">
            <SunflowerSvg size={30} withLeaves />
            <div>
              <p className="font-display text-2xl leading-none text-[#2F4A2C]">
                {STORE_CONFIG.storeName}
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#2F4A2C]/70">
                © 2026 {STORE_CONFIG.storeName}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-bold text-[#2F4A2C]/80">
            {STORE_CONFIG.twitterAccounts.map((handle) => (
              <a
                key={handle}
                href={getTwitterUrl(handle)}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#46783A] hover:underline"
              >
                @{handle}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={getWhatsappUrl(
          'Halo Melliora 🌻, aku mau tanya/order aplikasi premium!'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat WhatsApp ${STORE_CONFIG.storeName}`}
        className="fixed bottom-4 right-4 z-30 flex h-13 items-center gap-2 rounded-full bg-[#46783A] px-4 text-sm font-bold text-[#FFFBEA] shadow-[0_12px_28px_-8px_rgba(47,74,44,0.55)] ring-2 ring-[#FFD95A] transition-transform hover:-translate-y-0.5 hover:bg-[#3A6630] active:scale-95 sm:bottom-6 sm:right-6 sm:px-5"
      >
        <MessageCircle className="h-5 w-5 shrink-0" />
        <span className="hidden sm:inline">Chat WA</span>
      </a>
    </>
  );
};
