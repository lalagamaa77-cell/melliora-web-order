import { formatRupiah } from '../data/pricelist';

export interface CartItem {
  key: string;
  appId: string;
  appName: string;
  type: string;
  duration: string;
  price: number;
  qty: number;
  isAddon?: boolean;
}

export const CART_STORAGE_KEY = 'melliora_cart_v1';
export const REVIEWS_STORAGE_KEY = 'melliora_reviews_v1';

export function buildCartKey(
  appId: string,
  type: string,
  duration: string
): string {
  return `${appId}__${type}__${duration}`;
}

export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota / privacy mode errors gracefully
  }
}

export function buildOrderWhatsappMessage(params: {
  items: CartItem[];
  buyerName: string;
  twitterHandle: string;
  notes: string;
}): string {
  const { items, buyerName, twitterHandle, notes } = params;
  const lines = items.map((item, idx) => {
    const subtotal = item.price * item.qty;
    const itemDesc = item.isAddon
      ? `${item.appName} - ${item.type} ${item.duration} (Add-on)`
      : `${item.appName} - ${item.type} - ${item.duration}`;
    return `${idx + 1}. ${itemDesc} x${item.qty} = ${formatRupiah(subtotal)}`;
  });

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const cleanTwitter = twitterHandle.trim()
    ? twitterHandle.trim().startsWith('@')
      ? twitterHandle.trim()
      : `@${twitterHandle.trim()}`
    : '-';
  const cleanNotes = notes.trim() || '-';

  return [
    'Halo Melliora 🌻, aku mau order:',
    '',
    ...lines,
    '',
    `Total: ${formatRupiah(total)}`,
    '',
    `Nama: ${buyerName.trim()}`,
    `Twitter/X: ${cleanTwitter}`,
    `Catatan: ${cleanNotes}`,
  ].join('\n');
}

export function buildReviewWhatsappMessage(params: {
  name: string;
  rating: number;
  message: string;
}): string {
  const stars = '★'.repeat(params.rating) + '☆'.repeat(5 - params.rating);
  return [
    'Halo Melliora 🌻, aku mau kirim ulasan:',
    '',
    `Nama: ${params.name.trim()}`,
    `Rating: ${stars} (${params.rating}/5)`,
    `Ulasan: ${params.message.trim()}`,
  ].join('\n');
}
