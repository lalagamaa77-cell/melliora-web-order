import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CategoryId,
  PRICELIST_APPS,
  PRICELIST_CATEGORIES,
  PricelistApp,
  PricelistCategory,
  formatRupiah,
  getLowestPrice,
} from '../data/pricelist';
import { CartItem, buildCartKey } from '../utils/storage';
import { AppLogo } from './AppLogo';
import { SunflowerDivider, SunflowerSvg } from './SunflowerSvg';

interface PricelistSectionProps {
  cart: CartItem[];
  onAddToCart: (item: Omit<CartItem, 'qty'>) => void;
  onUpdateQty: (key: string, delta: number) => void;
}

type FilterValue = CategoryId | 'all';

interface LandscapeAppCardProps {
  app: PricelistApp;
  qtyByKey: Map<string, number>;
  cartCountForApp: number;
  bouncingKey: string | null;
  wideSingle?: boolean;
  onAddClick: (
    app: PricelistApp,
    type: string,
    duration: string,
    price: number,
    isAddon?: boolean
  ) => void;
  onUpdateQty: (key: string, delta: number) => void;
}

const LandscapeAppCard: React.FC<LandscapeAppCardProps> = ({
  app,
  qtyByKey,
  cartCountForApp,
  bouncingKey,
  wideSingle = false,
  onAddClick,
  onUpdateQty,
}) => {
  const mainGroups = useMemo(
    () => app.groups.filter((g) => !g.items.every((item) => item.isAddon)),
    [app.groups]
  );
  const addonGroups = useMemo(
    () => app.groups.filter((g) => g.items.every((item) => item.isAddon)),
    [app.groups]
  );

  const [selectedGroupIdx, setSelectedGroupIdx] = useState(0);
  const activeGroup = mainGroups[selectedGroupIdx] ?? mainGroups[0];
  const lowest = getLowestPrice(app);

  return (
    <article
      className={`group glass-cream-strong flex flex-col justify-between rounded-[1.75rem] p-4 transition-transform duration-200 hover:-translate-y-1 sm:p-5 ${
        wideSingle
          ? 'w-full lg:max-w-[680px]'
          : 'w-[308px] shrink-0 snap-start sm:w-[368px]'
      }`}
    >
      <div>
        {/* Card header: Real-style App Logo + App Title + Sunflower */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3.5">
            <AppLogo
              appId={app.id}
              appName={app.name}
              size={54}
              className="transition-transform duration-300 group-hover:scale-105"
            />
            <div className="min-w-0">
              <h4 className="truncate font-display text-[1.5rem] leading-none tracking-wide text-[#2F4A2C] sm:text-[1.65rem]">
                {app.name}
              </h4>
              <p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-xs font-semibold text-[#2F4A2C]/70">
                <span className="tabular-nums text-[#46783A]">
                  Mulai {formatRupiah(lowest)}
                </span>
                <span aria-hidden="true">·</span>
                <span>{mainGroups.length} tipe</span>
                {cartCountForApp > 0 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-bold tabular-nums text-[#46783A]">
                      {cartCountForApp} di keranjang
                    </span>
                  </>
                )}
              </p>
            </div>
          </div>

          <div
            className="shrink-0 opacity-85 transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110"
            aria-hidden="true"
          >
            <SunflowerSvg size={26} />
          </div>
        </div>

        {/* Plan-type switcher tabs inside the card */}
        {mainGroups.length > 1 ? (
          <div
            className="no-scrollbar mt-4 flex gap-1.5 overflow-x-auto pb-1"
            role="tablist"
            aria-label={`Tipe paket ${app.name}`}
          >
            {mainGroups.map((group, idx) => {
              const active = idx === selectedGroupIdx;
              return (
                <button
                  key={group.type}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGroupIdx(idx)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-bold transition-colors cursor-pointer sm:text-xs ${
                    active
                      ? 'bg-[#46783A] text-[#FFFBEA] shadow-xs'
                      : 'bg-[#FFF3B0]/70 text-[#2F4A2C] ring-1 ring-[#7DB86A]/28 hover:bg-[#FFD95A]/80'
                  }`}
                >
                  {group.type}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-4 flex items-center gap-2 text-xs font-bold text-[#46783A]">
            <span
              className="h-2 w-2 rounded-full bg-[#FFD95A] ring-1 ring-[#46783A]/30"
              aria-hidden="true"
            />
            <span>{activeGroup?.type}</span>
          </div>
        )}

        {/* Active plan durations & prices */}
        {activeGroup && (
          <div className="mt-3 rounded-2xl bg-[#FFFDF2]/95 px-3 py-1.5 ring-1 ring-[#7DB86A]/22 sm:px-3.5">
            <ul
              className={`divide-y divide-[#7DB86A]/18 ${
                wideSingle
                  ? 'sm:grid sm:grid-cols-2 sm:gap-x-5 sm:divide-y-0'
                  : 'max-h-[258px] overflow-y-auto pr-0.5'
              }`}
            >
              {activeGroup.items.map((durationItem) => {
                const key = buildCartKey(
                  app.id,
                  activeGroup.type,
                  durationItem.label
                );
                const qty = qtyByKey.get(key) ?? 0;
                const isBouncing = bouncingKey === key;

                return (
                  <li
                    key={durationItem.label}
                    className={`flex min-h-[50px] items-center justify-between gap-2 py-2 ${
                      wideSingle ? 'border-b border-[#7DB86A]/18 last:border-b-0' : ''
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="block truncate text-xs font-bold text-[#2F4A2C] sm:text-sm">
                        {durationItem.label}
                      </span>
                      <span className="block text-xs font-bold tabular-nums text-[#46783A] sm:text-sm">
                        {durationItem.isAddon ? '+' : ''}
                        {formatRupiah(durationItem.price)}
                      </span>
                    </div>

                    {qty > 0 ? (
                      <div
                        className="flex shrink-0 items-center rounded-full bg-[#CDE7B0]/70 p-0.5 ring-1 ring-[#7DB86A]/45"
                        aria-label={`Jumlah ${app.name} ${activeGroup.type} ${durationItem.label}`}
                      >
                        <button
                          type="button"
                          onClick={() => onUpdateQty(key, -1)}
                          aria-label={`Kurangi ${app.name} ${durationItem.label}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FFFBEA] text-[#2F4A2C] shadow-xs hover:bg-[#FFD95A] active:scale-90 cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[24px] text-center text-xs font-bold tabular-nums text-[#2F4A2C]">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(key, 1)}
                          aria-label={`Tambah ${app.name} ${durationItem.label}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#46783A] text-[#FFFBEA] shadow-xs hover:bg-[#3A6630] active:scale-90 cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <motion.button
                        type="button"
                        animate={
                          isBouncing
                            ? { scale: [1, 0.88, 1.08, 1] }
                            : { scale: 1 }
                        }
                        transition={{ duration: 0.28 }}
                        onClick={() =>
                          onAddClick(
                            app,
                            activeGroup.type,
                            durationItem.label,
                            durationItem.price,
                            durationItem.isAddon
                          )
                        }
                        className="inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#FFD95A] px-3 text-xs font-bold text-[#2F4A2C] ring-1 ring-[#2F4A2C]/12 transition-colors hover:bg-[#FFCE33] active:scale-95 cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Keranjang</span>
                      </motion.button>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      {/* Add-on bar (e.g., Canva Additional Designer +Rp2.000) */}
      {addonGroups.length > 0 && (
        <div className="mt-3 rounded-2xl bg-[#FFF3B0]/70 px-3.5 py-2.5 ring-1 ring-[#FFD95A]">
          {addonGroups.map((addonGroup) => (
            <div key={addonGroup.type} className="space-y-2">
              <p className="flex items-center gap-1.5 text-[11px] font-bold text-[#46783A]">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span>Add-on ({addonGroup.type})</span>
              </p>
              {addonGroup.items.map((item) => {
                const key = buildCartKey(app.id, addonGroup.type, item.label);
                const qty = qtyByKey.get(key) ?? 0;
                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0 text-xs font-bold text-[#2F4A2C]">
                      <span>{item.label}</span>{' '}
                      <span className="tabular-nums text-[#46783A]">
                        +{formatRupiah(item.price)}
                      </span>
                    </div>
                    {qty > 0 ? (
                      <div className="flex shrink-0 items-center rounded-full bg-[#CDE7B0] p-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(key, -1)}
                          aria-label={`Kurangi ${item.label}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FFFBEA] text-[#2F4A2C] cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[22px] text-center text-xs font-bold tabular-nums text-[#2F4A2C]">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(key, 1)}
                          aria-label={`Tambah ${item.label}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#46783A] text-[#FFFBEA] cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          onAddClick(
                            app,
                            addonGroup.type,
                            item.label,
                            item.price,
                            true
                          )
                        }
                        className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full bg-[#46783A] px-3 text-xs font-bold text-[#FFFBEA] hover:bg-[#3A6630] active:scale-95 cursor-pointer"
                      >
                        <Plus className="h-3 w-3" />
                        <span>Tambah</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </article>
  );
};

interface CategoryShelfProps {
  category: PricelistCategory;
  apps: PricelistApp[];
  qtyByKey: Map<string, number>;
  cart: CartItem[];
  bouncingKey: string | null;
  onAddClick: LandscapeAppCardProps['onAddClick'];
  onUpdateQty: (key: string, delta: number) => void;
}

const CategoryShelf: React.FC<CategoryShelfProps> = ({
  category,
  apps,
  qtyByKey,
  cart,
  bouncingKey,
  onAddClick,
  onUpdateQty,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const canScroll = apps.length > 1;

  const scrollShelf = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const distance = direction === 'left' ? -390 : 390;
    scrollRef.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.42 }}
      className="space-y-4"
    >
      {/* Shelf Header */}
      <div className="flex flex-wrap items-end justify-between gap-3 px-1">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#46783A]">
            Kategori {category.number} · {apps.length} aplikasi
          </p>
          <h3 className="font-display text-[clamp(1.85rem,4vw,2.5rem)] leading-tight text-[#2F4A2C]">
            {category.name}
          </h3>
          <p className="text-xs font-semibold text-[#2F4A2C]/75 sm:text-sm">
            {category.description}
          </p>
        </div>

        {canScroll && (
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#46783A]">
              Geser ke samping →
            </span>
            <div className="hidden items-center gap-1.5 sm:flex">
              <button
                type="button"
                onClick={() => scrollShelf('left')}
                aria-label={`Geser kiri ${category.name}`}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFBEA]/95 text-[#2F4A2C] shadow-sm ring-1 ring-[#7DB86A]/35 transition-colors hover:bg-[#FFD95A] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollShelf('right')}
                aria-label={`Geser kanan ${category.name}`}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFBEA]/95 text-[#2F4A2C] shadow-sm ring-1 ring-[#7DB86A]/35 transition-colors hover:bg-[#FFD95A] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Horizontal Landscape Scrolling Track */}
      <div
        ref={scrollRef}
        className={`shelf-scroll flex items-stretch gap-4 pb-3 pt-1 ${
          canScroll
            ? 'overflow-x-auto snap-x snap-mandatory'
            : 'overflow-visible'
        }`}
      >
        {apps.map((app) => {
          const cartCountForApp = cart
            .filter((c) => c.appId === app.id)
            .reduce((sum, c) => sum + c.qty, 0);

          return (
            <LandscapeAppCard
              key={app.id}
              app={app}
              qtyByKey={qtyByKey}
              cartCountForApp={cartCountForApp}
              bouncingKey={bouncingKey}
              wideSingle={apps.length === 1}
              onAddClick={onAddClick}
              onUpdateQty={onUpdateQty}
            />
          );
        })}
      </div>
    </motion.div>
  );
};

export const PricelistSection: React.FC<PricelistSectionProps> = ({
  cart,
  onAddToCart,
  onUpdateQty,
}) => {
  const [activeCategory, setActiveCategory] = useState<FilterValue>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [bouncingKey, setBouncingKey] = useState<string | null>(null);

  const qtyByKey = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of cart) {
      map.set(item.key, item.qty);
    }
    return map;
  }, [cart]);

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!trimmedQuery) return [];
    return PRICELIST_APPS.filter((app) => {
      const matchesName = app.name.toLowerCase().includes(trimmedQuery);
      const matchesGroup = app.groups.some((g) =>
        g.type.toLowerCase().includes(trimmedQuery)
      );
      return matchesName || matchesGroup;
    });
  }, [trimmedQuery]);

  const visibleCategories = useMemo(() => {
    if (activeCategory === 'all') return PRICELIST_CATEGORIES;
    return PRICELIST_CATEGORIES.filter((c) => c.id === activeCategory);
  }, [activeCategory]);

  const handleAddClick = (
    app: PricelistApp,
    type: string,
    duration: string,
    price: number,
    isAddon?: boolean
  ) => {
    const key = buildCartKey(app.id, type, duration);
    onAddToCart({
      key,
      appId: app.id,
      appName: app.name,
      type,
      duration,
      price,
      isAddon,
    });
    setBouncingKey(key);
    window.setTimeout(() => {
      setBouncingKey((curr) => (curr === key ? null : curr));
    }, 350);
  };

  return (
    <section
      id="pricelist"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-4 py-8 sm:px-6 sm:py-12"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mx-auto mb-7 max-w-xl sm:mb-9"
      >
        <div className="glass-cream rounded-[1.75rem] px-5 py-4 text-center sm:px-8 sm:py-5">
          <p className="text-xs font-bold tracking-wide text-[#46783A] sm:text-sm">
            Geser ke samping buat lihat semua
          </p>
          <h2 className="mt-0.5 font-display text-[clamp(2rem,5vw,3rem)] font-bold leading-tight text-[#2F4A2C]">
            Daftar Harga
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm font-semibold text-[#2F4A2C]/80 sm:text-base">
            Pilih kategori & durasi, langsung masuk keranjang.
          </p>
        </div>
      </motion.div>

      {/* Toolbar: Search + Category Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, delay: 0.08 }}
        className="glass-cream mb-8 rounded-[1.75rem] p-3.5 sm:p-5"
      >
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#46783A]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari aplikasi (contoh: Netflix, Spotify, Canva, GPT)..."
            aria-label="Cari nama aplikasi"
            className="h-12 w-full rounded-2xl bg-[#FFFBEA] pl-11 pr-11 text-sm font-semibold text-[#2F4A2C] placeholder-[#2F4A2C]/45 ring-1 ring-[#7DB86A]/35 transition-shadow focus:outline-none focus:ring-2 focus:ring-[#46783A]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Hapus pencarian"
              className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#2F4A2C]/70 hover:bg-[#CDE7B0]/50 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div
          className="no-scrollbar mt-3.5 flex gap-2 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Filter kategori aplikasi"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!trimmedQuery && activeCategory === 'all'}
            onClick={() => {
              setActiveCategory('all');
              if (trimmedQuery) setSearchQuery('');
            }}
            className={`flex min-h-[42px] shrink-0 items-center whitespace-nowrap rounded-full px-4 text-xs font-bold transition-all cursor-pointer sm:text-sm ${
              !trimmedQuery && activeCategory === 'all'
                ? 'bg-[#46783A] text-[#FFFBEA] shadow-sm'
                : 'bg-[#FFFBEA]/90 text-[#2F4A2C] ring-1 ring-[#7DB86A]/30 hover:bg-[#CDE7B0]/45'
            }`}
          >
            Semua ({PRICELIST_APPS.length})
          </button>

          {PRICELIST_CATEGORIES.map((category) => {
            const isSelected = !trimmedQuery && activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveCategory(category.id);
                  if (trimmedQuery) setSearchQuery('');
                }}
                className={`flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-xs font-bold transition-all cursor-pointer sm:text-sm ${
                  isSelected
                    ? 'bg-[#46783A] text-[#FFFBEA] shadow-sm'
                    : 'bg-[#FFFBEA]/90 text-[#2F4A2C] ring-1 ring-[#7DB86A]/30 hover:bg-[#CDE7B0]/45'
                }`}
              >
                <span className="opacity-70">{category.number}.</span>
                <span>{category.shortName}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Search mode OR Separated Category Horizontal Shelves */}
      {trimmedQuery ? (
        searchResults.length === 0 ? (
          <div className="glass-cream flex flex-col items-center rounded-[2rem] px-6 py-12 text-center">
            <SunflowerSvg size={54} withLeaves />
            <p className="mt-3 font-display text-2xl text-[#2F4A2C]">
              Aplikasi belum ditemukan
            </p>
            <p className="mt-1 text-sm font-medium text-[#2F4A2C]/75">
              Coba ketik kata kunci lain atau hapus pencarian untuk melihat semua
              kategori.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-4 inline-flex h-11 items-center rounded-full bg-[#46783A] px-5 text-sm font-bold text-[#FFFBEA] cursor-pointer hover:bg-[#3A6630]"
            >
              Reset pencarian
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="px-1 text-sm font-bold text-[#2F4A2C]">
              Hasil pencarian &ldquo;{searchQuery.trim()}&rdquo; —{' '}
              {searchResults.length} aplikasi ditemukan
            </p>
            <div className="shelf-scroll flex items-stretch gap-4 overflow-x-auto snap-x snap-mandatory pb-3 pt-1">
              {searchResults.map((app) => {
                const cartCountForApp = cart
                  .filter((c) => c.appId === app.id)
                  .reduce((sum, c) => sum + c.qty, 0);
                return (
                  <LandscapeAppCard
                    key={app.id}
                    app={app}
                    qtyByKey={qtyByKey}
                    cartCountForApp={cartCountForApp}
                    bouncingKey={bouncingKey}
                    onAddClick={handleAddClick}
                    onUpdateQty={onUpdateQty}
                  />
                );
              })}
            </div>
          </div>
        )
      ) : (
        <div className="space-y-12">
          {visibleCategories.map((category) => {
            const apps = PRICELIST_APPS.filter(
              (a) => a.categoryId === category.id
            );
            return (
              <CategoryShelf
                key={category.id}
                category={category}
                apps={apps}
                qtyByKey={qtyByKey}
                cart={cart}
                bouncingKey={bouncingKey}
                onAddClick={handleAddClick}
                onUpdateQty={onUpdateQty}
              />
            );
          })}
        </div>
      )}

      <div className="mt-14">
        <SunflowerDivider />
      </div>
    </section>
  );
};
