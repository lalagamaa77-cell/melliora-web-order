import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { getWhatsappUrl } from '../config';
import { formatRupiah } from '../data/pricelist';
import { CartItem, buildOrderWhatsappMessage } from '../utils/storage';
import { SunflowerSvg } from './SunflowerSvg';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [buyerName, setBuyerName] = useState('');
  const [twitterHandle, setTwitterHandle] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const totalQty = items.reduce((sum, item) => sum + item.qty, 0);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const validate = (): boolean => {
    if (items.length === 0) {
      setErrorMessage('Keranjang masih kosong. Tambahkan aplikasi dulu ya!');
      return false;
    }
    if (!buyerName.trim()) {
      setErrorMessage('Nama pembeli wajib diisi sebelum order ke WhatsApp.');
      return false;
    }
    setErrorMessage('');
    return true;
  };

  const handleOrderWhatsapp = () => {
    if (!validate()) return;
    const message = buildOrderWhatsappMessage({
      items,
      buyerName,
      twitterHandle,
      notes,
    });
    const url = getWhatsappUrl(message);
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleCopyMessage = async () => {
    if (!validate()) return;
    const message = buildOrderWhatsappMessage({
      items,
      buyerName,
      twitterHandle,
      notes,
    });
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setErrorMessage('Gagal menyalin otomatis. Silakan langsung klik Order via WhatsApp.');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-end sm:items-stretch"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#2F4A2C]/40 backdrop-blur-[2px]"
          />

          {/* Drawer / Bottom Sheet */}
          <motion.aside
            initial={{ y: '100%', x: 0 }}
            animate={{ y: 0, x: 0 }}
            exit={{ y: '100%', x: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full flex-col rounded-t-[2rem] bg-[#FFFBEA] shadow-2xl ring-1 ring-[#7DB86A]/35 sm:max-h-screen sm:max-w-md sm:rounded-l-[2rem] sm:rounded-tr-none"
          >
            {/* Mobile grab handle */}
            <div
              className="mx-auto mt-2.5 h-1.5 w-12 rounded-full bg-[#7DB86A]/35 sm:hidden"
              aria-hidden="true"
            />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#7DB86A]/25 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <SunflowerSvg size={28} />
                <div>
                  <h2
                    id="cart-drawer-title"
                    className="font-display text-2xl leading-none text-[#2F4A2C]"
                  >
                    Keranjang Order
                  </h2>
                  <p className="mt-0.5 text-xs font-semibold text-[#46783A] tabular-nums">
                    {totalQty} item dipilih
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup keranjang"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#CDE7B0]/50 text-[#2F4A2C] transition-colors hover:bg-[#FFD95A] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF3B0]">
                    <ShoppingBag className="h-7 w-7 text-[#46783A]" />
                  </div>
                  <p className="mt-3 font-display text-2xl text-[#2F4A2C]">
                    Keranjang masih kosong
                  </p>
                  <p className="mt-1 max-w-xs text-sm font-medium text-[#2F4A2C]/75">
                    Pilih aplikasi dari pricelist lalu tekan tombol + Keranjang.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-5 inline-flex h-11 items-center rounded-full bg-[#46783A] px-5 text-sm font-bold text-[#FFFBEA] cursor-pointer hover:bg-[#3A6630]"
                  >
                    Pilih Aplikasi
                  </button>
                </div>
              ) : (
                <>
                  {/* Clear button */}
                  <div className="mb-3 flex items-center justify-between text-xs font-semibold text-[#2F4A2C]/70">
                    <span>Daftar pesananmu</span>
                    <button
                      type="button"
                      onClick={onClearCart}
                      className="text-[#8C3B2B] underline-offset-2 hover:underline cursor-pointer"
                    >
                      Kosongkan semua
                    </button>
                  </div>

                  {/* Items list */}
                  <ul className="space-y-2.5">
                    {items.map((item) => (
                      <li
                        key={item.key}
                        className="rounded-2xl bg-[#FFFDF2] p-3.5 ring-1 ring-[#7DB86A]/25"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-[#2F4A2C]">
                              {item.appName}
                              {item.isAddon ? ' (Add-on)' : ''}
                            </p>
                            <p className="text-xs font-semibold text-[#2F4A2C]/70">
                              {item.type} · {item.duration}
                            </p>
                            <p className="mt-1 text-xs font-bold tabular-nums text-[#46783A]">
                              {formatRupiah(item.price)} × {item.qty} ={' '}
                              {formatRupiah(item.price * item.qty)}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Hapus ${item.appName} ${item.duration}`}
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#8C3B2B] transition-colors hover:bg-[#8C3B2B]/10 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-2.5 flex items-center justify-end gap-2">
                          <div className="flex items-center rounded-full bg-[#CDE7B0]/55 p-0.5 ring-1 ring-[#7DB86A]/35">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, -1)}
                              aria-label="Kurangi jumlah"
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFBEA] text-[#2F4A2C] cursor-pointer hover:bg-[#FFD95A]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[28px] text-center text-sm font-bold tabular-nums text-[#2F4A2C]">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, 1)}
                              aria-label="Tambah jumlah"
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#46783A] text-[#FFFBEA] cursor-pointer hover:bg-[#3A6630]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Buyer info form */}
                  <div className="mt-5 space-y-3 border-t border-[#7DB86A]/25 pt-4">
                    <h3 className="text-sm font-bold text-[#2F4A2C]">
                      Data Pembeli
                    </h3>

                    <div>
                      <label
                        htmlFor="buyer-name"
                        className="mb-1 block text-xs font-bold text-[#2F4A2C]/85"
                      >
                        Nama pembeli <span className="text-[#B44C3B]">*</span>
                      </label>
                      <input
                        id="buyer-name"
                        type="text"
                        required
                        value={buyerName}
                        onChange={(e) => {
                          setBuyerName(e.target.value);
                          if (errorMessage) setErrorMessage('');
                        }}
                        placeholder="Contoh: Dinda"
                        className="h-11 w-full rounded-xl bg-white px-3.5 text-sm font-semibold text-[#2F4A2C] placeholder-[#2F4A2C]/40 ring-1 ring-[#7DB86A]/35 focus:outline-none focus:ring-2 focus:ring-[#46783A]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="buyer-twitter"
                        className="mb-1 block text-xs font-bold text-[#2F4A2C]/85"
                      >
                        Username Twitter/X (opsional)
                      </label>
                      <input
                        id="buyer-twitter"
                        type="text"
                        value={twitterHandle}
                        onChange={(e) => setTwitterHandle(e.target.value)}
                        placeholder="Contoh: @namakamu"
                        className="h-11 w-full rounded-xl bg-white px-3.5 text-sm font-semibold text-[#2F4A2C] placeholder-[#2F4A2C]/40 ring-1 ring-[#7DB86A]/35 focus:outline-none focus:ring-2 focus:ring-[#46783A]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="buyer-notes"
                        className="mb-1 block text-xs font-bold text-[#2F4A2C]/85"
                      >
                        Catatan (opsional)
                      </label>
                      <textarea
                        id="buyer-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Misal: email untuk invite Canva/Spotify, dll."
                        className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm font-semibold text-[#2F4A2C] placeholder-[#2F4A2C]/40 ring-1 ring-[#7DB86A]/35 focus:outline-none focus:ring-2 focus:ring-[#46783A]"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Footer totals & CTA */}
            {items.length > 0 && (
              <div className="border-t border-[#7DB86A]/25 bg-[#FFF3B0]/55 px-5 py-4">
                {errorMessage && (
                  <p
                    role="alert"
                    className="mb-3 rounded-xl bg-[#FCE8E6] px-3 py-2 text-xs font-bold text-[#8C3B2B]"
                  >
                    {errorMessage}
                  </p>
                )}

                <div className="mb-3 flex items-baseline justify-between">
                  <span className="text-sm font-bold text-[#2F4A2C]">
                    Total Pembayaran
                  </span>
                  <span className="font-display text-3xl leading-none tabular-nums text-[#2F4A2C]">
                    {formatRupiah(totalPrice)}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={handleOrderWhatsapp}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#46783A] px-5 text-sm font-bold text-[#FFFBEA] shadow-md transition-transform hover:bg-[#3A6630] active:scale-[0.98] cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Order via WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="flex h-10 w-full items-center justify-center gap-1.5 rounded-full bg-[#FFFBEA] px-4 text-xs font-bold text-[#2F4A2C] ring-1 ring-[#7DB86A]/40 transition-colors hover:bg-[#FFD95A]/60 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#46783A]" />
                        <span>Format order disalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Salin format order</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
