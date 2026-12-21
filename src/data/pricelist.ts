/**
 * ============================================================
 * DATA PRICELIST MELLIORA
 * ============================================================
 * Edit harga, durasi, tipe, atau tambah aplikasi baru di file ini.
 * Semua harga ditulis dalam angka bulat rupiah (contoh: 6000 → Rp6.000).
 */

export interface PriceDuration {
  label: string;
  price: number;
  /** Jika true, ditampilkan sebagai add-on seperti "+Rp2.000" */
  isAddon?: boolean;
}

export interface ProductPlanGroup {
  type: string;
  items: PriceDuration[];
}

export interface PricelistApp {
  id: string;
  name: string;
  categoryId: CategoryId;
  note?: string;
  groups: ProductPlanGroup[];
}

export type CategoryId =
  | 'film-streaming'
  | 'music-entertainment'
  | 'design-editing'
  | 'ai-productivity'
  | 'education-learning';

export interface PricelistCategory {
  id: CategoryId;
  number: string;
  name: string;
  shortName: string;
  description: string;
}

export const PRICELIST_CATEGORIES: PricelistCategory[] = [
  {
    id: 'film-streaming',
    number: '01',
    name: 'Film & Streaming',
    shortName: 'Film & Streaming',
    description: 'Nonton film, drama, anime, dan series favorit tanpa batas.',
  },
  {
    id: 'music-entertainment',
    number: '02',
    name: 'Music & Entertainment',
    shortName: 'Music',
    description: 'Streaming musik bebas iklan dan kualitas audio jernih.',
  },
  {
    id: 'design-editing',
    number: '03',
    name: 'Design & Editing',
    shortName: 'Design & Editing',
    description: 'Alat desain, foto, dan editing video untuk konten & tugas.',
  },
  {
    id: 'ai-productivity',
    number: '04',
    name: 'AI & Productivity',
    shortName: 'AI & Productivity',
    description: 'Asisten AI, terjemahan, dokumen, dan produktivitas harian.',
  },
  {
    id: 'education-learning',
    number: '05',
    name: 'Education & Learning',
    shortName: 'Education',
    description: 'Belajar bahasa dan tingkatkan skill setiap hari.',
  },
];

export const PRICELIST_APPS: PricelistApp[] = [
  // ============================================================
  // 01. FILM & STREAMING
  // ============================================================
  {
    id: 'netflix',
    name: 'NETFLIX',
    categoryId: 'film-streaming',
    groups: [
      {
        type: '1P1U',
        items: [
          { label: '1 Hari', price: 6000 },
          { label: '3 Hari', price: 12000 },
          { label: '7 Hari', price: 18000 },
          { label: '1 Bulan', price: 45000 },
          { label: '2 Bulan', price: 85000 },
        ],
      },
      {
        type: '1P2U',
        items: [
          { label: '1 Bulan', price: 30000 },
          { label: '2 Bulan', price: 55000 },
        ],
      },
      {
        type: 'Semi Private',
        items: [
          { label: '1 Bulan', price: 55000 },
          { label: '2 Bulan', price: 90000 },
        ],
      },
      {
        type: 'Anti Limit',
        items: [{ label: '1 Bulan', price: 60000 }],
      },
      {
        type: 'Single Screen',
        items: [{ label: '1 Bulan', price: 70000 }],
      },
    ],
  },
  {
    id: 'prime-video',
    name: 'PRIME VIDEO',
    categoryId: 'film-streaming',
    groups: [
      {
        type: 'Sharing',
        items: [
          { label: '1 Hari', price: 4000 },
          { label: '3 Hari', price: 8000 },
          { label: '7 Hari', price: 12000 },
          { label: '1 Bulan (4U–5U)', price: 15000 },
          { label: '1 Bulan (3U)', price: 20000 },
          { label: '1 Bulan (2U)', price: 25000 },
        ],
      },
      {
        type: 'Private',
        items: [{ label: '1 Bulan', price: 35000 }],
      },
    ],
  },
  {
    id: 'vidio-platinum',
    name: 'VIDIO PLATINUM',
    categoryId: 'film-streaming',
    groups: [
      {
        type: 'Private – All Device',
        items: [
          { label: '1 Hari', price: 12000 },
          { label: '3 Hari', price: 18000 },
          { label: '7 Hari', price: 25000 },
          { label: '1 Bulan', price: 55000 },
        ],
      },
      {
        type: 'Private – Mobile',
        items: [
          { label: '1 Hari', price: 10000 },
          { label: '3 Hari', price: 15000 },
          { label: '7 Hari', price: 20000 },
          { label: '1 Bulan', price: 40000 },
        ],
      },
    ],
  },
  {
    id: 'disney-plus',
    name: 'DISNEY+',
    categoryId: 'film-streaming',
    groups: [
      {
        type: 'Premium – 8 User',
        items: [
          { label: '1 Hari', price: 5000 },
          { label: '3 Hari', price: 10000 },
          { label: '7 Hari', price: 15000 },
          { label: '1 Bulan', price: 30000 },
        ],
      },
      {
        type: 'Premium – 6 User',
        items: [
          { label: '1 Hari', price: 5000 },
          { label: '3 Hari', price: 12000 },
          { label: '7 Hari', price: 20000 },
          { label: '1 Bulan', price: 35000 },
        ],
      },
      {
        type: 'Premium – 4 User',
        items: [
          { label: '1 Hari', price: 7000 },
          { label: '3 Hari', price: 14000 },
          { label: '7 Hari', price: 23000 },
          { label: '1 Bulan', price: 45000 },
        ],
      },
      {
        type: 'Premium – 3 User',
        items: [
          { label: '1 Hari', price: 10000 },
          { label: '3 Hari', price: 15000 },
          { label: '7 Hari', price: 25000 },
          { label: '1 Bulan', price: 60000 },
        ],
      },
    ],
  },
  {
    id: 'viu',
    name: 'VIU',
    categoryId: 'film-streaming',
    groups: [
      {
        type: 'Private ANLIM',
        items: [
          { label: '1 Hari', price: 3000 },
          { label: '3 Hari', price: 6000 },
          { label: '7 Hari', price: 10000 },
          { label: '1 Bulan', price: 15000 },
          { label: '2 Bulan', price: 20000 },
          { label: '3 Bulan', price: 25000 },
          { label: '6 Bulan', price: 40000 },
          { label: '1 Tahun', price: 50000 },
        ],
      },
    ],
  },
  {
    id: 'hbo-max',
    name: 'HBO MAX',
    categoryId: 'film-streaming',
    groups: [
      {
        type: 'Standard Plan – Sharing 5U',
        items: [
          { label: '1 Hari', price: 5000 },
          { label: '3 Hari', price: 8000 },
          { label: '7 Hari', price: 15000 },
          { label: '1 Bulan', price: 25000 },
        ],
      },
      {
        type: 'Standard Plan – Sharing 2U ANLIM',
        items: [
          { label: '1 Hari', price: 7000 },
          { label: '3 Hari', price: 12000 },
          { label: '7 Hari', price: 20000 },
        ],
      },
      {
        type: 'Standard Plan – Private',
        items: [{ label: '1 Bulan', price: 90000 }],
      },
      {
        type: 'Ultimate Plan – Sharing 8U',
        items: [
          { label: '1 Hari', price: 7000 },
          { label: '3 Hari', price: 12000 },
          { label: '7 Hari', price: 20000 },
          { label: '1 Bulan', price: 35000 },
        ],
      },
      {
        type: 'Ultimate Plan – Sharing 4U ANLIM',
        items: [
          { label: '1 Hari', price: 8000 },
          { label: '3 Hari', price: 18000 },
          { label: '7 Hari', price: 25000 },
          { label: '1 Bulan', price: 45000 },
        ],
      },
      {
        type: 'Ultimate Plan – Private',
        items: [{ label: '1 Bulan', price: 125000 }],
      },
    ],
  },
  {
    id: 'iqiyi',
    name: 'IQIYI',
    categoryId: 'film-streaming',
    groups: [
      {
        type: 'Standard – Sharing',
        items: [
          { label: '7 Hari', price: 10000 },
          { label: '1 Bulan', price: 15000 },
          { label: '3 Bulan', price: 30000 },
          { label: '1 Tahun', price: 40000 },
        ],
      },
      {
        type: 'Standard – Private',
        items: [{ label: '1 Bulan', price: 40000 }],
      },
      {
        type: 'Premium – Sharing',
        items: [
          { label: '1 Hari', price: 5000 },
          { label: '3 Hari', price: 10000 },
          { label: '5 Hari', price: 12000 },
          { label: '7 Hari', price: 15000 },
          { label: '1 Bulan', price: 25000 },
          { label: '6 Bulan', price: 45000 },
          { label: '1 Tahun', price: 55000 },
        ],
      },
      {
        type: 'Premium – Sharing Anti Limit',
        items: [
          { label: '7 Hari', price: 20000 },
          { label: '14 Hari', price: 25000 },
          { label: '1 Bulan', price: 30000 },
        ],
      },
      {
        type: 'Premium – Private',
        items: [
          { label: '7 Hari', price: 25000 },
          { label: '1 Bulan', price: 45000 },
        ],
      },
    ],
  },
  {
    id: 'wetv',
    name: 'WETV',
    categoryId: 'film-streaming',
    groups: [
      {
        type: 'Sharing 6U',
        items: [
          { label: '1 Hari', price: 5000 },
          { label: '3 Hari', price: 7000 },
          { label: '7 Hari', price: 10000 },
          { label: '1 Bulan', price: 15000 },
          { label: '2 Bulan', price: 20000 },
          { label: '3 Bulan', price: 25000 },
        ],
      },
      {
        type: 'Sharing 3U',
        items: [
          { label: '1 Hari', price: 6000 },
          { label: '3 Hari', price: 10000 },
          { label: '7 Hari', price: 15000 },
          { label: '1 Bulan', price: 25000 },
          { label: '2 Bulan', price: 30000 },
          { label: '3 Bulan', price: 35000 },
        ],
      },
      {
        type: 'Private',
        items: [
          { label: '7 Hari', price: 20000 },
          { label: '1 Bulan', price: 40000 },
        ],
      },
    ],
  },
  {
    id: 'youku',
    name: 'YOUKU',
    categoryId: 'film-streaming',
    groups: [
      {
        type: 'Sharing',
        items: [
          { label: '1 Hari', price: 4000 },
          { label: '3 Hari', price: 7000 },
          { label: '7 Hari', price: 10000 },
          { label: '1 Bulan', price: 15000 },
          { label: '3 Bulan', price: 25000 },
          { label: '1 Tahun', price: 45000 },
        ],
      },
      {
        type: 'Private',
        items: [{ label: '1 Bulan', price: 45000 }],
      },
    ],
  },
  {
    id: 'loklok',
    name: 'LOKLOK',
    categoryId: 'film-streaming',
    groups: [
      {
        type: 'Basic (No TV) – Sharing',
        items: [
          { label: '1 Hari', price: 5000 },
          { label: '3 Hari', price: 8000 },
          { label: '5 Hari', price: 11000 },
          { label: '7 Hari', price: 15000 },
          { label: '1 Bulan', price: 27000 },
        ],
      },
      {
        type: 'Basic – Sharing ANLIM',
        items: [
          { label: '7 Hari', price: 20000 },
          { label: '1 Bulan', price: 30000 },
        ],
      },
      {
        type: 'Basic – Private',
        items: [
          { label: '7 Hari', price: 25000 },
          { label: '1 Bulan', price: 60000 },
        ],
      },
      {
        type: 'Standard (Bisa TV) – Sharing',
        items: [
          { label: '1 Hari', price: 8000 },
          { label: '3 Hari', price: 12000 },
          { label: '7 Hari', price: 17000 },
          { label: '14 Hari', price: 26000 },
          { label: '1 Bulan', price: 30000 },
          { label: '2 Bulan', price: 35000 },
          { label: '3 Bulan', price: 40000 },
        ],
      },
      {
        type: 'Standard – Sharing ANLIM',
        items: [
          { label: '7 Hari', price: 25000 },
          { label: '1 Bulan', price: 40000 },
        ],
      },
      {
        type: 'Standard – Private',
        items: [
          { label: '7 Hari', price: 35000 },
          { label: '1 Bulan', price: 85000 },
        ],
      },
    ],
  },
  {
    id: 'bstation',
    name: 'BSTATION',
    categoryId: 'film-streaming',
    groups: [
      {
        type: 'Sharing',
        items: [
          { label: '1 Hari', price: 5000 },
          { label: '3 Hari', price: 8000 },
          { label: '7 Hari', price: 11000 },
          { label: '1 Bulan', price: 15000 },
          { label: '3 Bulan', price: 25000 },
          { label: '1 Tahun', price: 45000 },
        ],
      },
      {
        type: 'Private',
        items: [{ label: '1 Bulan', price: 40000 }],
      },
    ],
  },
  {
    id: 'crunchyroll',
    name: 'CRUNCHYROLL',
    categoryId: 'film-streaming',
    groups: [
      {
        type: 'Sharing',
        items: [
          { label: '1 Bulan', price: 25000 },
          { label: '6 Bulan', price: 35000 },
          { label: '1 Tahun', price: 40000 },
        ],
      },
      {
        type: 'Private',
        items: [{ label: '1 Bulan', price: 30000 }],
      },
    ],
  },
  {
    id: 'viki',
    name: 'VIKI',
    categoryId: 'film-streaming',
    groups: [
      {
        type: 'Sharing',
        items: [
          { label: '1 Bulan (6U)', price: 15000 },
          { label: '1 Bulan (4U)', price: 25000 },
        ],
      },
      {
        type: 'Private',
        items: [
          { label: '7 Hari', price: 18000 },
          { label: '1 Bulan', price: 40000 },
        ],
      },
    ],
  },

  // ============================================================
  // 02. MUSIC & ENTERTAINMENT
  // ============================================================
  {
    id: 'spotify',
    name: 'SPOTIFY',
    categoryId: 'music-entertainment',
    groups: [
      {
        type: 'Harian',
        items: [
          { label: '1 Hari', price: 6000 },
          { label: '3 Hari', price: 10000 },
          { label: '7 Hari', price: 18000 },
        ],
      },
      {
        type: 'Famplan',
        items: [
          { label: '1 Bulan', price: 35000 },
          { label: '2 Bulan', price: 65000 },
          { label: '3 Bulan', price: 95000 },
        ],
      },
      {
        type: 'Inplan',
        items: [
          { label: '1 Bulan', price: 40000 },
          { label: '2 Bulan', price: 75000 },
          { label: '3 Bulan', price: 110000 },
        ],
      },
    ],
  },

  // ============================================================
  // 03. DESIGN & EDITING
  // ============================================================
  {
    id: 'canva',
    name: 'CANVA',
    categoryId: 'design-editing',
    note: 'Bisa tambah add-on Designer (+Rp2.000) di bawah.',
    groups: [
      {
        type: 'Member',
        items: [
          { label: '1 Hari', price: 3000 },
          { label: '3 Hari', price: 5000 },
          { label: '7 Hari', price: 7000 },
          { label: '1 Bulan', price: 12000 },
          { label: '2 Bulan', price: 14000 },
          { label: '3 Bulan', price: 17000 },
          { label: '4 Bulan', price: 20000 },
          { label: '5 Bulan', price: 24000 },
          { label: '6 Bulan', price: 27000 },
          { label: '1 Tahun', price: 37000 },
          { label: '1 Tahun EDU', price: 40000 },
        ],
      },
      {
        type: 'Additional',
        items: [{ label: 'Designer', price: 2000, isAddon: true }],
      },
    ],
  },
  {
    id: 'capcut',
    name: 'CAPCUT',
    categoryId: 'design-editing',
    groups: [
      {
        type: 'Sharing 2U',
        items: [
          { label: '1 Hari', price: 9000 },
          { label: '3 Hari', price: 15000 },
          { label: '7 Hari', price: 20000 },
          { label: '1 Bulan', price: 45000 },
        ],
      },
      {
        type: 'Private',
        items: [
          { label: '1 Hari', price: 10000 },
          { label: '3 Hari', price: 18000 },
          { label: '7 Hari', price: 25000 },
          { label: '1 Bulan', price: 60000 },
        ],
      },
    ],
  },
  {
    id: 'picsart',
    name: 'PICSART',
    categoryId: 'design-editing',
    groups: [
      {
        type: 'Sharing',
        items: [{ label: '1 Bulan', price: 15000 }],
      },
      {
        type: 'Private',
        items: [{ label: '1 Bulan', price: 25000 }],
      },
    ],
  },
  {
    id: 'alight-motion',
    name: 'ALIGHT MOTION',
    categoryId: 'design-editing',
    groups: [
      {
        type: 'Sharing',
        items: [
          { label: '1 Bulan', price: 15000 },
          { label: '1 Tahun', price: 30000 },
        ],
      },
      {
        type: 'Private',
        items: [
          { label: '1 Bulan', price: 35000 },
          { label: '1 Tahun', price: 50000 },
        ],
      },
    ],
  },

  // ============================================================
  // 04. AI & PRODUCTIVITY
  // ============================================================
  {
    id: 'claude-ai',
    name: 'CLAUDE AI',
    categoryId: 'ai-productivity',
    groups: [
      {
        type: 'Sharing 5U',
        items: [
          { label: '1 Hari', price: 35000 },
          { label: '3 Hari', price: 45000 },
          { label: '7 Hari', price: 75000 },
          { label: '1 Bulan', price: 150000 },
        ],
      },
      {
        type: 'Sharing 3U',
        items: [
          { label: '1 Hari', price: 40000 },
          { label: '3 Hari', price: 60000 },
          { label: '5 Hari', price: 70000 },
          { label: '7 Hari', price: 80000 },
          { label: '1 Bulan', price: 180000 },
        ],
      },
      {
        type: 'Sharing 2U',
        items: [
          { label: '1 Hari', price: 45000 },
          { label: '3 Hari', price: 75000 },
          { label: '5 Hari', price: 85000 },
          { label: '7 Hari', price: 110000 },
        ],
      },
      {
        type: 'Private',
        items: [
          { label: '1 Hari', price: 60000 },
          { label: '3 Hari', price: 120000 },
          { label: '7 Hari', price: 175000 },
          { label: '1 Bulan', price: 400000 },
        ],
      },
    ],
  },
  {
    id: 'gpt-plus',
    name: 'GPT PLUS',
    categoryId: 'ai-productivity',
    groups: [
      {
        type: 'Sharing 8U',
        items: [
          { label: '1 Hari', price: 10000 },
          { label: '3 Hari', price: 15000 },
          { label: '7 Hari', price: 25000 },
          { label: '1 Bulan', price: 45000 },
        ],
      },
      {
        type: 'Sharing 5U',
        items: [
          { label: '1 Hari', price: 15000 },
          { label: '3 Hari', price: 25000 },
          { label: '7 Hari', price: 35000 },
          { label: '1 Bulan', price: 60000 },
        ],
      },
      {
        type: 'Sharing 3U',
        items: [
          { label: '1 Hari', price: 20000 },
          { label: '3 Hari', price: 35000 },
          { label: '7 Hari', price: 45000 },
          { label: '1 Bulan', price: 80000 },
        ],
      },
      {
        type: 'Private',
        items: [
          { label: '1 Hari', price: 55000 },
          { label: '3 Hari', price: 75000 },
          { label: '7 Hari', price: 115000 },
          { label: '1 Bulan', price: 230000 },
        ],
      },
    ],
  },
  {
    id: 'quillbot',
    name: 'QUILLBOT',
    categoryId: 'ai-productivity',
    groups: [
      {
        type: 'Sharing 8U',
        items: [{ label: '1 Bulan', price: 25000 }],
      },
      {
        type: 'Sharing 5U',
        items: [
          { label: '7 Hari', price: 15000 },
          { label: '14 Hari', price: 20000 },
          { label: '1 Bulan', price: 30000 },
        ],
      },
      {
        type: 'Private',
        items: [{ label: '1 Bulan', price: 60000 }],
      },
    ],
  },
  {
    id: 'deepl',
    name: 'DEEPL',
    categoryId: 'ai-productivity',
    groups: [
      {
        type: 'Sharing',
        items: [{ label: '1 Bulan', price: 30000 }],
      },
      {
        type: 'Private',
        items: [
          { label: '1 Hari', price: 10000 },
          { label: '3 Hari', price: 5000 },
          { label: '1 Bulan', price: 40000 },
        ],
      },
    ],
  },
  {
    id: 'get-contact',
    name: 'GET CONTACT',
    categoryId: 'ai-productivity',
    groups: [
      {
        type: 'Private',
        items: [
          { label: '1 Bulan', price: 15000 },
          { label: '1x Cek', price: 1000 },
        ],
      },
    ],
  },
  {
    id: 'scribd',
    name: 'SCRIBD',
    categoryId: 'ai-productivity',
    groups: [
      {
        type: 'Sharing',
        items: [{ label: '1 Bulan', price: 15000 }],
      },
      {
        type: 'Private',
        items: [{ label: '1 Bulan', price: 35000 }],
      },
    ],
  },
  {
    id: 'ilovepdf',
    name: 'ILOVEPDF',
    categoryId: 'ai-productivity',
    groups: [
      {
        type: 'Sharing',
        items: [
          { label: '1 Bulan', price: 15000 },
          { label: '1 Tahun', price: 35000 },
        ],
      },
    ],
  },

  // ============================================================
  // 05. EDUCATION & LEARNING
  // ============================================================
  {
    id: 'duolingo-super',
    name: 'DUOLINGO SUPER',
    categoryId: 'education-learning',
    groups: [
      {
        type: 'Famplan',
        items: [
          { label: '1 Hari', price: 7000 },
          { label: '3 Hari', price: 10000 },
          { label: '7 Hari', price: 15000 },
          { label: '1 Bulan', price: 20000 },
          { label: '3 Bulan', price: 40000 },
          { label: '6 Bulan', price: 70000 },
        ],
      },
    ],
  },
];

/** Format angka rupiah menjadi `Rp6.000` (tanpa spasi & tanpa desimal) */
export function formatRupiah(amount: number): string {
  const formatted = new Intl.NumberFormat('id-ID', {
    maximumFractionDigits: 0,
  }).format(amount);
  return `Rp${formatted}`;
}

export function getLowestPrice(app: PricelistApp): number {
  let min = Infinity;
  for (const group of app.groups) {
    for (const item of group.items) {
      if (!item.isAddon && item.price < min) {
        min = item.price;
      }
    }
  }
  return min === Infinity ? 0 : min;
}
