'use client';

import React, { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Eye, Heart, RotateCcw, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { GEMSTONES, gemTypeToSlug, type GemstoneCert } from '@/lib/gemstones';
import { useStore } from '@/components/StoreContext';

const STONE_TYPES = [
  'All',
  'Emerald',
  'Sapphire',
  'Ruby',
  'Alexandrite',
  'Spinel',
  'Tsavorite Garnet',
  'Hessonite Garnet',
  'Morganite',
  'Paraiba',
  'Padparadscha',
  'Tanzanite',
  'Aquamarine',
  'Diamond',
];
const STONE_SHAPES = ['All', 'Emerald Cut', 'Oval', 'Cushion', 'Trillion', 'Pear', 'Radiant', 'Asscher'];
const CERTS: ('All' | GemstoneCert)[] = ['All', 'GIA', 'AGL', 'IGI'];

function CatalogContent() {
  const searchParams = useSearchParams();
  const paramsKey = searchParams.toString();

  const [prevParamsKey, setPrevParamsKey] = useState(paramsKey);
  const [selectedType, setSelectedType] = useState(() => searchParams.get('type') || 'All');
  const [selectedShape, setSelectedShape] = useState(() => searchParams.get('shape') || 'All');
  const [selectedCert, setSelectedCert] = useState<string>(() => searchParams.get('cert') || 'All');
  const [maxPriceUsd, setMaxPriceUsd] = useState<number>(() => Number(searchParams.get('maxPrice')) || 40000);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [searchTerm, setSearchTerm] = useState<string>(() => searchParams.get('q') || '');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  if (paramsKey !== prevParamsKey) {
    setPrevParamsKey(paramsKey);
    setSelectedType(searchParams.get('type') || 'All');
    setSelectedShape(searchParams.get('shape') || 'All');
    setSelectedCert(searchParams.get('cert') || 'All');
    setMaxPriceUsd(Number(searchParams.get('maxPrice')) || 40000);
    setSearchTerm(searchParams.get('q') || '');
  }

  const { formatPrice, inspectStone, toggleWishlist, isWishlisted } = useStore();

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const list = GEMSTONES.filter((g) => {
      if (selectedType !== 'All' && g.type.toLowerCase() !== selectedType.toLowerCase()) return false;
      if (selectedShape !== 'All' && g.shape.toLowerCase() !== selectedShape.toLowerCase()) return false;
      if (selectedCert !== 'All' && g.cert.toLowerCase() !== selectedCert.toLowerCase()) return false;
      if (g.priceUsd > maxPriceUsd) return false;
      if (q) {
        const text = `${g.sku} ${g.title} ${g.type} ${g.shape} ${g.origin}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.priceUsd - b.priceUsd);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.priceUsd - a.priceUsd);
    if (sortBy === 'carat-desc') return [...list].sort((a, b) => b.carat - a.carat);
    return list;
  }, [selectedType, selectedShape, selectedCert, maxPriceUsd, sortBy, searchTerm]);

  function resetFilters() {
    setSelectedType('All');
    setSelectedShape('All');
    setSelectedCert('All');
    setMaxPriceUsd(40000);
    setSortBy('featured');
    setSearchTerm('');
  }

  const filterPanel = (
    <div className="space-y-6">
      <div>
        <label className="text-[11px] font-mono uppercase tracking-[0.14em] text-light-secondary block mb-2">
          Keyword or SKU
        </label>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search SKU, Muzo, Hessonite, Ceylon..."
          className="w-full px-3 py-2 bg-light-surface border border-light-outline-variant text-xs focus:outline-none focus:border-light-primary"
        />
      </div>

      <div>
        <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-light-secondary mb-2.5">
          Gemstone Variety
        </p>
        <div className="flex flex-wrap gap-1.5">
          {STONE_TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setSelectedType(t)}
              className={`px-2.5 py-1.5 text-xs border transition-colors ${
                selectedType === t
                  ? 'bg-light-primary text-light-on-primary border-light-primary'
                  : 'border-light-outline-variant text-light-on-surface-variant hover:border-light-primary'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-light-secondary mb-2.5">
          Silhouette / Cut
        </p>
        <div className="flex flex-wrap gap-1.5">
          {STONE_SHAPES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSelectedShape(s)}
              className={`px-2.5 py-1.5 text-xs border transition-colors ${
                selectedShape === s
                  ? 'bg-light-secondary text-light-on-secondary border-light-secondary'
                  : 'border-light-outline-variant text-light-on-surface-variant hover:border-light-secondary'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-light-secondary mb-2.5">
          Certificate Lab
        </p>
        <div className="grid grid-cols-4 gap-1.5">
          {CERTS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setSelectedCert(c)}
              className={`py-1.5 text-xs font-mono border transition-colors ${
                selectedCert === c
                  ? 'bg-light-primary text-light-on-primary border-light-primary'
                  : 'border-light-outline-variant text-light-on-surface-variant hover:border-light-primary'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-light-secondary">
            Budget Ceiling
          </span>
          <span className="text-xs font-mono text-light-primary tabular-nums">
            {formatPrice(maxPriceUsd)}
          </span>
        </div>
        <input
          type="range"
          min={3000}
          max={40000}
          step={1000}
          value={maxPriceUsd}
          onChange={(e) => setMaxPriceUsd(Number(e.target.value))}
          className="w-full accent-light-primary"
        />
      </div>

      <button
        type="button"
        onClick={resetFilters}
        className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 border border-light-outline-variant text-xs uppercase tracking-wider hover:border-light-primary transition-colors"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        Reset Filters
      </button>
    </div>
  );

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-light-outline-variant">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-light-secondary mb-2">
            Certified Loose Inventory
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-light-on-surface">
            The Gemstone Vault Catalog
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2 border border-light-primary text-light-primary text-xs uppercase tracking-wider"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters ({filtered.length})
          </button>

          <select
            aria-label="Sort catalog gemstones"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3.5 py-2 bg-light-surface-container-lowest border border-light-outline-variant text-xs font-mono focus:outline-none focus:border-light-primary"
          >
            <option value="featured">Sort: Featured Vault</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="carat-desc">Carat: Highest First</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="hidden lg:block lg:col-span-3 bg-light-surface-container-lowest border border-light-outline-variant p-6 sticky top-24">
          {filterPanel}
        </aside>

        <div className="lg:col-span-9">
          <div className="flex items-center justify-between mb-4 text-xs text-light-on-surface-variant">
            <span>
              Showing <strong className="font-mono text-light-on-surface">{filtered.length}</strong> unique certified parcels
            </span>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant p-12 text-center space-y-4">
              <p className="font-display text-2xl text-light-on-surface">
                No Certified Lots Match Active Filters
              </p>
              <p className="text-xs text-light-on-surface-variant max-w-md mx-auto">
                Widen your carat budget or reset filters to browse all certified stones.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-5 py-2.5 bg-light-primary text-light-on-primary text-xs uppercase tracking-widest"
              >
                Show All Gemstones
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.map((stone) => {
                const wish = isWishlisted(stone.sku);
                const basicSearchHref = `/${gemTypeToSlug(stone.type)}/basic-search?sku=${encodeURIComponent(stone.sku)}`;
                return (
                  <div
                    key={stone.sku}
                    className="group bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors flex flex-col"
                  >
                    <div className="relative aspect-[4/3] bg-dark-surface-container-lowest overflow-hidden">
                      <Link href={basicSearchHref} className="block w-full h-full">
                        <img
                          src={stone.img}
                          alt={stone.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(stone)}
                        aria-label={`Wishlist ${stone.title}`}
                        className="absolute top-3 right-3 p-2 bg-dark-surface-container-lowest/80 text-white hover:text-dark-secondary"
                      >
                        <Heart className={`w-4 h-4 ${wish ? 'fill-current text-dark-secondary' : ''}`} />
                      </button>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-mono uppercase tracking-[0.1em] text-light-secondary mb-1">
                          {stone.sku} · {stone.cert} · {stone.origin}
                        </p>
                        <Link href={basicSearchHref}>
                          <h2 className="font-display text-xl text-light-on-surface group-hover:text-light-primary transition-colors leading-snug">
                            {stone.title}
                          </h2>
                        </Link>
                        <p className="text-xs text-light-on-surface-variant mt-1">
                          {stone.shape} · {stone.carat.toFixed(2)} ct · {stone.treatment}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
                        <span className="font-mono text-base text-light-primary font-semibold tabular-nums">
                          {formatPrice(stone.priceUsd)}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => inspectStone(stone)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-light-outline-variant text-xs hover:border-light-primary"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            Inspect
                          </button>
                          <Link
                            href={basicSearchHref}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-light-primary text-light-on-primary text-xs hover:bg-light-primary-container"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            Search
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setMobileFilterOpen(false)}
            className="flex-1 bg-black/60 backdrop-blur-xs"
          />
          <div className="w-full max-w-xs bg-light-surface-container-lowest h-full overflow-y-auto p-6 border-l border-light-outline-variant shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant">
              <h2 className="font-display text-2xl text-light-on-surface">Filter Vault</h2>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close mobile filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterPanel}
            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="w-full py-3 bg-light-primary text-light-on-primary text-xs uppercase tracking-widest"
            >
              View {filtered.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1320px] mx-auto px-6 py-20 text-center text-sm font-mono text-light-on-surface-variant">
          Loading Certified Gemstone Vault...
        </div>
      }
    >
      <CatalogContent />
    </Suspense>
  );
}
