/**
 * ============================================================
 * KONFIGURASI TOKO MELLIORA
 * ============================================================
 * Edit file ini untuk mengganti nomor WhatsApp, akun X,
 * link Telegram, background web, banner hero, dan gambar
 * testimoni dengan mudah.
 */

export interface TestimonialChatMessage {
  sender: 'buyer' | 'seller';
  text: string;
  time: string;
}

export interface TestimonialSlot {
  id: string;
  appId: string;
  buyerName: string;
  label: string;
  caption: string;
  /** Isi dengan URL/path screenshot asli Anda untuk mengganti tampilan chat */
  imageUrl: string;
  alt: string;
  appTag: string;
  dateLabel: string;
  chatMessages: TestimonialChatMessage[];
}

export interface ReviewItem {
  id: string;
  name: string;
  rating: number;
  message: string;
  date: string;
}

export const STORE_CONFIG = {
  storeName: 'Melliora',
  tagline: 'App premium murah, aman & amanah',
  subtitle: 'Pilih aplikasi, masukin keranjang, tinggal checkout via WA.',
  updateLabel: 'Update Desember 2026',

  // Nomor WhatsApp (tanpa tanda + atau spasi)
  whatsappDisplay: '082379454932',
  whatsappNumber: '6282379454932',

  // Link testimoni Telegram
  telegramProofUrl: 'https://t.me/pro0fmell',
  telegramProofHandle: '@pro0fmell',

  // Daftar akun Twitter/X (tanpa Instagram sesuai permintaan)
  twitterAccounts: [
    'melliorastore',
    'kedaiora',
    'melliorapp',
    'pk2pw2',
  ] as const,

  /**
   * Gambar Background & Tema Utama
   * Taruh file gambar di folder /public/assets/... lalu ganti path di bawah.
   *
   * Default: bunga matahari cat air (IMG_9877_b6be1b16.jpeg).
   * Alternatif pola gingham kuning:
   * '/assets/aistudio/IMG_9874_fc034d2d.jpeg'
   */
  backgroundImage: '/assets/aistudio/IMG_9877_b6be1b16.jpeg',
  sunflowerBackdropImage: '',
  heroBanner: '/assets/aistudio/IMG_9876_53909126.jpeg',
  storeAvatar: '/assets/aistudio/IMG_9875_7bac05b3.jpeg',

  /**
   * Galeri Testimoni
   * Default menampilkan tampilan preview chat order yang rapi.
   * Kalau sudah punya screenshot asli, isi `imageUrl` (misal '/assets/testimoni/bukti-1.jpg').
   */
  testimonialImages: [
    {
      id: 'proof-1',
      appId: 'netflix',
      buyerName: 'Dinda',
      label: 'Netflix 1P1U',
      caption: 'Netflix 1P1U 1 Bulan · langsung aktif',
      imageUrl: '',
      alt: 'Testimoni order Netflix di Melliora',
      appTag: 'Netflix',
      dateLabel: 'Desember 2026',
      chatMessages: [
        { sender: 'buyer', text: 'kak mau netflix 1p1u 1 bulan ya', time: '14.12' },
        { sender: 'seller', text: 'siap kak, ini detail akunnya udah dikirim ya', time: '14.15' },
        { sender: 'buyer', text: 'udah masuk kak lancar banget, makasihh', time: '14.17' },
      ],
    },
    {
      id: 'proof-2',
      appId: 'spotify',
      buyerName: 'Fajar',
      label: 'Spotify Famplan',
      caption: 'Spotify Famplan · aman sampai habis',
      imageUrl: '',
      alt: 'Testimoni order Spotify di Melliora',
      appTag: 'Spotify',
      dateLabel: 'Desember 2026',
      chatMessages: [
        { sender: 'buyer', text: 'kak link invite spotify famplan udah masuk', time: '19.04' },
        { sender: 'buyer', text: 'langsung premium makasih banyak ya', time: '19.05' },
        { sender: 'seller', text: 'sama-sama kak, selamat dengerin musik', time: '19.06' },
      ],
    },
    {
      id: 'proof-3',
      appId: 'canva',
      buyerName: 'Tiara',
      label: 'Canva + Designer',
      caption: 'Canva Member + Designer · fast respon',
      imageUrl: '',
      alt: 'Testimoni order Canva di Melliora',
      appTag: 'Canva',
      dateLabel: 'Desember 2026',
      chatMessages: [
        { sender: 'buyer', text: 'order canva 1 bulan + designer ya kak', time: '09.21' },
        { sender: 'seller', text: 'done invite ke email kakak, coba cek ya', time: '09.24' },
        { sender: 'buyer', text: 'aman udah pro semua, gercep bgtt', time: '09.25' },
      ],
    },
    {
      id: 'proof-4',
      appId: 'gpt-plus',
      buyerName: 'Bagas',
      label: 'GPT Plus',
      caption: 'GPT Plus Sharing · lancar buat tugas',
      imageUrl: '',
      alt: 'Testimoni order GPT Plus di Melliora',
      appTag: 'GPT Plus',
      dateLabel: 'Desember 2026',
      chatMessages: [
        { sender: 'buyer', text: 'kak gpt plus 1 minggu ready?', time: '21.10' },
        { sender: 'seller', text: 'ready kak, langsung aku kirim aksesnya', time: '21.12' },
        { sender: 'buyer', text: 'mantap udah login kak, thank you', time: '21.15' },
      ],
    },
  ] satisfies TestimonialSlot[],

  /** Contoh awal ulasan pembeli (tersimpan di localStorage perangkat pengunjung) */
  initialReviews: [
    {
      id: 'rev-1',
      name: 'Nadia',
      rating: 5,
      message:
        'Udah sering langganan Netflix sama Viu di sini. Responnya cepet, adminnya ramah, harganya juga paling oke.',
      date: '14 Desember 2026',
    },
    {
      id: 'rev-2',
      name: 'Raka',
      rating: 5,
      message:
        'Order Canva setahun + add-on Designer nggak nyampe 5 menit beres. Tinggal klik di web langsung kebentuk format WA-nya.',
      date: '16 Desember 2026',
    },
    {
      id: 'rev-3',
      name: 'Salsa',
      rating: 5,
      message:
        'Spotify Famplan aman dipakai sampai habis, Duolingo Super juga lancar. Bakal repeat order lagi sih.',
      date: '18 Desember 2026',
    },
  ] satisfies ReviewItem[],
};

export function getWhatsappUrl(message?: string): string {
  const base = `https://wa.me/${STORE_CONFIG.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function getTwitterUrl(username: string): string {
  return `https://x.com/${username.replace(/^@/, '')}`;
}
