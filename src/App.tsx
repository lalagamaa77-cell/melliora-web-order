/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { STORE_CONFIG } from './config';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PricelistSection } from './components/PricelistSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { CartDrawer } from './components/CartDrawer';
import { AmbientSunflowerLayer } from './components/SunflowerSvg';
import {
  CART_STORAGE_KEY,
  CartItem,
  loadFromStorage,
  saveToStorage,
} from './utils/storage';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadFromStorage<CartItem[]>(CART_STORAGE_KEY, [])
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartPulseKey, setCartPulseKey] = useState(0);
  const [toastText, setToastText] = useState<string | null>(null);

  useEffect(() => {
    saveToStorage(CART_STORAGE_KEY, cart);
  }, [cart]);

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const showToast = useCallback((text: string) => {
    setToastText(text);
    window.setTimeout(() => {
      setToastText((curr) => (curr === text ? null : curr));
    }, 1900);
  }, []);

  const handleAddToCart = useCallback(
    (newItem: Omit<CartItem, 'qty'>) => {
      setCart((prev) => {
        const existing = prev.find((i) => i.key === newItem.key);
        if (existing) {
          return prev.map((i) =>
            i.key === newItem.key ? { ...i, qty: i.qty + 1 } : i
          );
        }
        return [...prev, { ...newItem, qty: 1 }];
      });
      setCartPulseKey((k) => k + 1);
      showToast(`${newItem.appName} (${newItem.duration}) masuk keranjang`);
    },
    [showToast]
  );

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
    if (delta > 0) {
      setCartPulseKey((k) => k + 1);
    }
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate min-h-screen overflow-x-clip">
        {/* Watercolor sunflower photo wallpaper from config.ts */}
        <div
          className="pointer-events-none fixed inset-0 z-0 melliora-bg-photo"
          style={{
            backgroundColor: '#FFFDF2',
            backgroundImage: `url("${STORE_CONFIG.backgroundImage}")`,
          }}
          aria-hidden="true"
        />

        {/* Delicate translucent veil so sunflowers stay vivid while text stays crisp */}
        <div
          className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-b from-[#FFFDF2]/22 via-transparent to-[#CDE7B0]/22"
          aria-hidden="true"
        />

        {/* Ambient floating sunflowers & falling petals */}
        <AmbientSunflowerLayer
          sunflowerBackdropImage={STORE_CONFIG.sunflowerBackdropImage}
        />

        {/* Main single-page storefront */}
        <div className="relative z-10">
          <Navbar
            totalItems={totalItems}
            cartPulseKey={cartPulseKey}
            onOpenCart={() => setIsCartOpen(true)}
          />

          <main>
            <Hero />
            <PricelistSection
              cart={cart}
              onAddToCart={handleAddToCart}
              onUpdateQty={handleUpdateQty}
            />
            <TestimonialsSection />
            <ReviewsSection />
          </main>

          <ContactAndFooter />
        </div>

        <CartDrawer
          isOpen={isCartOpen}
          items={cart}
          onClose={() => setIsCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
        />

        {/* Subtle toast notification when adding items */}
        <AnimatePresence>
          {toastText && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              role="status"
              aria-live="polite"
              className="pointer-events-none fixed bottom-20 left-1/2 z-40 flex max-w-[90vw] -translate-x-1/2 items-center gap-2 rounded-full bg-[#2F4A2C] px-4 py-2.5 text-xs font-bold text-[#FFFBEA] shadow-lg sm:bottom-6 sm:text-sm"
            >
              <Check className="h-4 w-4 shrink-0 text-[#FFD95A]" />
              <span className="truncate">{toastText}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
