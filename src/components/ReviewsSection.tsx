import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, MessageCircle, Send, Star } from 'lucide-react';
import { ReviewItem, STORE_CONFIG, getWhatsappUrl } from '../config';
import {
  REVIEWS_STORAGE_KEY,
  buildReviewWhatsappMessage,
  loadFromStorage,
  saveToStorage,
} from '../utils/storage';
import { SunflowerDivider, SunflowerSvg } from './SunflowerSvg';

function formatIndonesianDate(date: Date): string {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<ReviewItem[]>(() =>
    loadFromStorage<ReviewItem[]>(
      REVIEWS_STORAGE_KEY,
      STORE_CONFIG.initialReviews
    )
  );
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [message, setMessage] = useState('');
  const [errorText, setErrorText] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const avgRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        ).toFixed(1)
      : '5.0';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setErrorText('Nama dan isi ulasan wajib diisi ya.');
      return;
    }
    setErrorText('');

    const newReview: ReviewItem = {
      id: `rev-${Date.now()}`,
      name: name.trim(),
      rating,
      message: message.trim(),
      date: formatIndonesianDate(new Date()),
    };

    const next = [newReview, ...reviews];
    setReviews(next);
    saveToStorage(REVIEWS_STORAGE_KEY, next);
    setName('');
    setRating(5);
    setMessage('');
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 3200);
  };

  const handleSendToWhatsapp = () => {
    const waName = name.trim() || 'Pembeli Melliora';
    const waMessage =
      message.trim() || 'Terima kasih Melliora, layanannya memuaskan!';
    const url = getWhatsappUrl(
      buildReviewWhatsappMessage({
        name: waName,
        rating,
        message: waMessage,
      })
    );
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <section
      id="ulasan"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-4 py-8 sm:px-6 sm:py-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mx-auto mb-8 max-w-xl"
      >
        <div className="glass-cream rounded-[1.75rem] px-5 py-4 text-center sm:px-8 sm:py-5">
          <p className="text-xs font-bold tracking-wide text-[#46783A] sm:text-sm">
            Rating {avgRating}/5 · {reviews.length} ulasan
          </p>
          <h2 className="mt-0.5 font-display text-[clamp(2rem,5vw,3rem)] font-bold leading-tight text-[#2F4A2C]">
            Ulasan Pembeli
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm font-semibold text-[#2F4A2C]/80 sm:text-base">
            Udah pernah order? Boleh banget tinggalin ulasan singkat di sini.
          </p>
        </div>
      </motion.div>

      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Review Form */}
        <motion.form
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          onSubmit={handleSubmit}
          className="glass-cream-strong relative rounded-[2rem] p-5 sm:p-6 lg:col-span-5"
        >
          <div className="mb-4 flex items-center gap-2.5">
            <SunflowerSvg size={28} />
            <h3 className="font-display text-2xl text-[#2F4A2C]">
              Tulis Ulasanmu
            </h3>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="review-name"
                className="mb-1 block text-xs font-bold text-[#2F4A2C]/85"
              >
                Nama kamu
              </label>
              <input
                id="review-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errorText) setErrorText('');
                }}
                placeholder="Contoh: Aulia"
                className="h-11 w-full rounded-xl bg-white px-3.5 text-sm font-semibold text-[#2F4A2C] placeholder-[#2F4A2C]/40 ring-1 ring-[#7DB86A]/35 focus:outline-none focus:ring-2 focus:ring-[#46783A]"
              />
            </div>

            <div>
              <span className="mb-1.5 block text-xs font-bold text-[#2F4A2C]/85">
                Rating
              </span>
              <div
                className="flex items-center gap-1"
                role="radiogroup"
                aria-label="Pilih rating bintang"
              >
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = (hoverRating || rating) >= star;
                  return (
                    <button
                      key={star}
                      type="button"
                      role="radio"
                      aria-checked={rating === star}
                      aria-label={`${star} bintang`}
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="flex h-10 w-10 items-center justify-center rounded-xl transition-transform hover:scale-110 active:scale-95 cursor-pointer"
                    >
                      <Star
                        className={`h-6 w-6 transition-colors ${
                          active
                            ? 'fill-[#F5B700] text-[#D99B00]'
                            : 'fill-transparent text-[#2F4A2C]/30'
                        }`}
                      />
                    </button>
                  );
                })}
                <span className="ml-2 text-xs font-bold tabular-nums text-[#46783A]">
                  {rating}/5
                </span>
              </div>
            </div>

            <div>
              <label
                htmlFor="review-message"
                className="mb-1 block text-xs font-bold text-[#2F4A2C]/85"
              >
                Isi ulasan
              </label>
              <textarea
                id="review-message"
                rows={3}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errorText) setErrorText('');
                }}
                placeholder="Ceritain pengalaman order di Melliora..."
                className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm font-semibold text-[#2F4A2C] placeholder-[#2F4A2C]/40 ring-1 ring-[#7DB86A]/35 focus:outline-none focus:ring-2 focus:ring-[#46783A]"
              />
            </div>

            {errorText && (
              <p
                role="alert"
                className="rounded-xl bg-[#FCE8E6] px-3 py-2 text-xs font-bold text-[#8C3B2B]"
              >
                {errorText}
              </p>
            )}

            {submittedNotice && (
              <p className="flex items-center gap-1.5 rounded-xl bg-[#CDE7B0]/65 px-3 py-2 text-xs font-bold text-[#2F4A2C]">
                <Check className="h-4 w-4 text-[#46783A]" />
                <span>Terima kasih! Ulasanmu sudah ditambahkan.</span>
              </p>
            )}

            <div className="flex flex-col gap-2 pt-1">
              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#46783A] px-5 text-sm font-bold text-[#FFFBEA] shadow-sm transition-transform hover:bg-[#3A6630] active:scale-[0.98] cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>Simpan Ulasan</span>
              </button>

              <button
                type="button"
                onClick={handleSendToWhatsapp}
                className="flex h-10 w-full items-center justify-center gap-1.5 rounded-full bg-[#FFD95A] px-4 text-xs font-bold text-[#2F4A2C] ring-1 ring-[#2F4A2C]/12 transition-colors hover:bg-[#FFCE33] cursor-pointer"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Kirim juga ke WhatsApp</span>
              </button>
            </div>

            <p className="text-center text-[11px] font-semibold text-[#2F4A2C]/60">
              Catatan: ulasan yang kamu tulis tersimpan di perangkat ini.
            </p>
          </div>
        </motion.form>

        {/* Reviews list */}
        <div className="space-y-4 lg:col-span-7">
          {reviews.map((review, idx) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.2) }}
              className="glass-cream relative rounded-[1.75rem] p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFD95A]/80 font-display text-xl text-[#2F4A2C] ring-1 ring-[#46783A]/15">
                    {review.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#2F4A2C]">
                      {review.name}
                    </h4>
                    <p className="text-[11px] font-semibold text-[#2F4A2C]/60">
                      {review.date}
                    </p>
                  </div>
                </div>

                <div
                  className="flex items-center gap-0.5"
                  aria-label={`Rating ${review.rating} dari 5`}
                >
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`h-4 w-4 ${
                        s <= review.rating
                          ? 'fill-[#F5B700] text-[#D99B00]'
                          : 'fill-transparent text-[#2F4A2C]/25'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <p className="mt-3 text-sm font-medium leading-relaxed text-[#2F4A2C]/90">
                &ldquo;{review.message}&rdquo;
              </p>
            </motion.article>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <SunflowerDivider />
      </div>
    </section>
  );
};
