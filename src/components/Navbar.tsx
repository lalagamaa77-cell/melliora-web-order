import React, { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { STORE_CONFIG } from '../config';
import { SunflowerSvg } from './SunflowerSvg';

interface NavbarProps {
  totalItems: number;
  cartPulseKey: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#pricelist', label: 'Pricelist' },
  { href: '#testimoni', label: 'Testimoni' },
  { href: '#ulasan', label: 'Ulasan' },
  { href: '#kontak', label: 'Kontak' },
];

export const Navbar: React.FC<NavbarProps> = ({
  totalItems,
  cartPulseKey,
  onOpenCart,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [wiggling, setWiggling] = useState(false);

  useEffect(() => {
    if (cartPulseKey === 0) return;
    setWiggling(true);
    const timer = window.setTimeout(() => setWiggling(false), 600);
    return () => window.clearTimeout(timer);
  }, [cartPulseKey]);

  return (
    <header className="sticky top-0 z-40 w-full px-3 pt-2.5 sm:px-5">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-2xl bg-[#FFFBEA]/88 px-4 shadow-[0_8px_24px_-12px_rgba(47,74,44,0.22)] ring-1 ring-[#7DB86A]/30 backdrop-blur-md sm:h-16 sm:px-6 md:gap-8">
        {/* Zone 1: Brand mark */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#46783A] rounded-lg"
          aria-label={`${STORE_CONFIG.storeName} — Beranda`}
        >
          <SunflowerSvg size={28} className="shrink-0" />
          <span className="font-display text-[1.6rem] font-extrabold leading-none tracking-tight melliora-nav-gradient sm:text-[1.8rem]">
            {STORE_CONFIG.storeName}
          </span>
        </a>

        {/* Zone 2: Desktop nav links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-sm font-semibold text-[#2F4A2C]/85 underline-offset-4 transition-colors hover:text-[#46783A] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#46783A] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Cart CTA + mobile toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenCart}
            className={`relative flex h-10 items-center gap-2 whitespace-nowrap rounded-full bg-[#46783A] px-3.5 text-sm font-bold text-[#FFFBEA] shadow-sm transition-transform hover:bg-[#3A6630] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F4A2C] focus-visible:ring-offset-2 sm:h-11 sm:px-4 cursor-pointer ${
              wiggling ? 'animate-cart-wiggle' : ''
            }`}
            aria-label={`Buka keranjang (${totalItems} item)`}
          >
            <ShoppingBag className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">Keranjang</span>
            <span
              className={`flex h-5 min-w-[20px] items-center justify-center rounded-full px-1 text-xs font-bold tabular-nums transition-colors ${
                totalItems > 0
                  ? 'bg-[#FFD95A] text-[#2F4A2C]'
                  : 'bg-[#FFFBEA]/20 text-[#FFFBEA]'
              }`}
            >
              {totalItems}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-[#2F4A2C] transition-colors hover:bg-[#CDE7B0]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#46783A] md:hidden cursor-pointer"
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Navigasi seluler"
            className="mx-auto mt-2 max-w-6xl rounded-2xl bg-[#FFFBEA]/96 p-3 shadow-lg ring-1 ring-[#7DB86A]/30 backdrop-blur-md md:hidden"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center justify-center rounded-xl px-3 text-sm font-bold text-[#2F4A2C] transition-colors hover:bg-[#CDE7B0]/55"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
