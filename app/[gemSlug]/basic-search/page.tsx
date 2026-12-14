'use client';

import React, { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import {
  Award,
  CheckCircle2,
  ChevronRight,
  Eye,
  Heart,
  LayoutGrid,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Table as TableIcon,
} from 'lucide-react';
import {
  GEMSTONES,
  getSpeciesGuideBySlug,
  SPECIES_DIRECTORY,
  type GemstoneCert,
} from '@/lib/gemstones';
import { useStore } from '@/components/StoreContext';

const SHAPE_OPTIONS = ['All', 'Oval', 'Emerald Cut', 'Cushion', 'Trillion', 'Pear', 'Radiant', 'Asscher'] as const;

const CARAT_RANGES = [
  { id: 'all', label: 'All Weights', min: 0, max: 100 },
  { id: 'under2', label: '1.00 – 2.25 ct', min: 1.0, max: 2.25 },
  { id: 'mid', label: '2.26 – 3.50 ct', min: 2.26, max: 3.5 },
  { id: 'collector', label: '3.51+ ct', min: 3.51, max: 100 },
] as const;

const CERT_OPTIONS: ('All' | GemstoneCert)[] = ['All', 'GIA', 'AGL', 'IGI'];

function BasicSearchContent() {
  const params = useParams<{ gemSlug: string }>();
  const searchParams = useSearchParams();
  const gemSlug = params?.gemSlug ?? 'all';
  const highlightedSku = searchParams.get('sku') ?? '';
  const speciesInfo = getSpeciesGuideBySlug(gemSlug);

  const { formatPrice, inspectStone, toggleWishlist, isWishlisted, addToBag } = useStore();

  const [prevSlug, setPrevSlug] = useState(gemSlug);
  const [selectedShape, setSelectedShape] = useState<string>('All');
  const [selectedCaratId, setSelectedCaratId] = useState<string>('all');
  const [selectedCert, setSelectedCert] = useState<string>('All');
  const [maxPriceUsd, setMaxPriceUsd] = useState<number>(40000);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  if (gemSlug !== prevSlug) {
    setPrevSlug(gemSlug);
    setSelectedShape('All');
    setSelectedCaratId('all');
    setSelectedCert('All');
    setMaxPriceUsd(40000);
  }

  const spotlightStone = useMemo(() => {
    if (highlightedSku) {
      const exact = GEMSTONES.find((g) => g.sku === highlightedSku);
      if (exact) return exact;
    }
    if (speciesInfo.type !== 'All') {
      return GEMSTONES.find((g) => g.type === speciesInfo.type) ?? null;
    }
    return null;
  }, [highlightedSku, speciesInfo.type]);

  const filteredStones = useMemo(() => {
    const caratBand = CARAT_RANGES.find((c) => c.id === selectedCaratId) ?? CARAT_RANGES[0];

    const list = GEMSTONES.filter((stone) => {
      if (speciesInfo.type !== 'All' && stone.type !== speciesInfo.type) return false;
      if (selectedShape !== 'All' && stone.shape !== selectedShape) return false;
      if (selectedCert !== 'All' && stone.cert !== selectedCert) return false;
      if (stone.carat < caratBand.min || stone.carat > caratBand.max) return false;
      if (stone.priceUsd > maxPriceUsd) return false;
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.priceUsd - b.priceUsd);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.priceUsd - a.priceUsd);
    if (sortBy === 'carat-desc') return [...list].sort((a, b) => b.carat - a.carat);
    return list;
  }, [speciesInfo.type, selectedShape, selectedCaratId, selectedCert, maxPriceUsd, sortBy]);

  function resetAllFilters() {
    setSelectedShape('All');
    setSelectedCaratId('all');
    setSelectedCert('All');
    setMaxPriceUsd(40000);
    setSortBy('featured');
  }

  return (
    <div className="bg-light-surface pb-20">
      {/* 1. Breadcrumb & Species Switcher */}
      <div className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-light-on-surface-variant">
            <Link href="/" className="hover:text-light-primary">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/catalog" className="hover:text-light-primary">Gemstones</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-light-on-surface font-medium">{speciesInfo.displayName}</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-mono text-light-secondary">Basic Search</span>
          </nav>

          {/* Quick GemsNY-Style Variety Switcher */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {SPECIES_DIRECTORY.map((sp) => {
              const active = sp.slug === speciesInfo.slug;
              return (
                <Link
                  key={sp.slug}
                  href={`/${sp.slug}/basic-search`}
                  className={`px-3 py-1.5 text-xs tracking-wide whitespace-nowrap shrink-0 border transition-colors ${
                    active
                      ? 'bg-light-primary text-light-on-primary border-light-primary font-semibold'
                      : 'bg-light-surface text-light-on-surface-variant border-light-outline-variant hover:border-light-primary hover:text-light-on-surface'
                  }`}
                >
                  {sp.type === 'All' ? 'All Stones' : sp.type}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. GemsNY-Style "Make Your Own Ring" Progress Strip */}
      <div className="bg-dark-surface-container-lowest text-dark-on-surface border-b border-dark-outline-variant">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 flex items-center justify-center bg-dark-secondary text-dark-on-secondary font-mono text-xs font-semibold shrink-0">
              1
            </span>
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-dark-secondary">
                Choose Certified Gemstone
              </p>
              <p className="text-[11px] text-dark-on-surface-variant">Active Step · Basic Search</p>
            </div>
          </div>

          <Link
            href={spotlightStone ? `/builder?sku=${encodeURIComponent(spotlightStone.sku)}` : '/builder'}
            className="flex items-center gap-3 opacity-80 hover:opacity-100 transition-opacity"
          >
            <span className="w-7 h-7 flex items-center justify-center border border-dark-outline-variant font-mono text-xs shrink-0">
              2
            </span>
            <div>
              <p className="text-xs font-medium tracking-wider uppercase">Choose Setting &amp; Metal</p>
              <p className="text-[11px] text-dark-on-surface-variant">Platinum 950 or 18K Gold</p>
            </div>
          </Link>

          <Link href="/builder" className="flex items-center gap-3 opacity-80 hover:opacity-100 transition-opacity">
            <span className="w-7 h-7 flex items-center justify-center border border-dark-outline-variant font-mono text-xs shrink-0">
              3
            </span>
            <div>
              <p className="text-xs font-medium tracking-wider uppercase">Complete Bespoke Ring</p>
              <p className="text-[11px] text-dark-on-surface-variant">Size, Engraving &amp; Vault Save</p>
            </div>
          </Link>
        </div>
      </div>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* 3. Species Editorial Banner & Gemological Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start bg-light-surface-container-lowest border border-light-outline-variant p-6 sm:p-8">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-light-secondary">
              GIA &amp; AGL Certified Loose Inventory
            </p>
            <h1 className="font-display text-4xl sm:text-5xl text-light-on-surface leading-tight">
              {speciesInfo.displayName} — Basic Search
            </h1>
            <p className="text-sm text-light-on-surface-variant leading-relaxed max-w-2xl">
              {speciesInfo.summary}
            </p>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-3 pt-2 lg:pt-0 lg:border-l lg:border-light-outline-variant lg:pl-6 text-xs">
            <div>
              <span className="text-light-on-surface-variant block">Mohs Hardness</span>
              <span className="font-mono font-semibold text-light-on-surface text-sm">
                {speciesInfo.mohs}
              </span>
            </div>
            <div>
              <span className="text-light-on-surface-variant block">Refractive Index</span>
              <span className="font-mono font-semibold text-light-on-surface text-sm">
                {speciesInfo.refractiveIndex}
              </span>
            </div>
            <div className="col-span-2">
              <span className="text-light-on-surface-variant block">Primary Mine Origins</span>
              <span className="font-medium text-light-on-surface">
                {speciesInfo.primaryOrigins}
              </span>
            </div>
          </div>
        </div>

        {/* 4. Clicked / Spotlight Gemstone Dossier Panel */}
        {spotlightStone && (
          <div className="bg-light-surface-container-low border border-light-primary p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-3 aspect-[4/3] overflow-hidden bg-dark-surface-container-lowest border border-light-outline-variant">
              <img
                src={spotlightStone.img}
                alt={spotlightStone.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-light-primary">
                <CheckCircle2 className="w-4 h-4" />
                <span>Selected Center Parcel</span>
                <span aria-hidden="true">·</span>
                <span>{spotlightStone.sku}</span>
                <span aria-hidden="true">·</span>
                <span>{spotlightStone.cert} Lab Dossier</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl text-light-on-surface">
                {spotlightStone.title}
              </h2>
              <p className="text-xs text-light-on-surface-variant leading-relaxed">
                {spotlightStone.tagline}
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-1.5 pt-2 text-xs">
                <span>
                  <strong className="text-light-on-surface">Weight:</strong> {spotlightStone.carat.toFixed(2)} ct
                </span>
                <span>
                  <strong className="text-light-on-surface">Cut:</strong> {spotlightStone.shape}
                </span>
                <span>
                  <strong className="text-light-on-surface">Dimensions:</strong> {spotlightStone.dimensionsMm}
                </span>
                <span>
                  <strong className="text-light-on-surface">Treatment:</strong> {spotlightStone.treatment}
                </span>
              </div>
            </div>

            <div className="lg:col-span-3 flex flex-col gap-2.5 lg:items-end">
              <p className="font-mono text-2xl font-semibold text-light-primary tabular-nums">
                {formatPrice(spotlightStone.priceUsd)}
              </p>
              <Link
                href={`/builder?sku=${encodeURIComponent(spotlightStone.sku)}`}
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 bg-light-primary text-light-on-primary text-xs font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                Select Stone &amp; Build Ring
              </Link>
              <button
                type="button"
                onClick={() =>
                  addToBag({
                    sku: spotlightStone.sku,
                    title: spotlightStone.title,
                    setting: `Loose Certified Parcel (${spotlightStone.cert})`,
                    priceUsd: spotlightStone.priceUsd,
                    img: spotlightStone.img,
                  })
                }
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-light-primary text-light-primary text-xs font-semibold uppercase tracking-wider hover:bg-light-surface-container-lowest transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                Buy Loose Stone
              </button>
            </div>
          </div>
        )}

        {/* 5. GemsNY-Style Horizontal Basic Search 4C Filter Grid */}
        <section
          aria-label="Basic Search Gemstone Filters"
          className="bg-light-surface-container-lowest border border-light-outline-variant p-5 sm:p-6 space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {/* Filter 1: Shape / Cut */}
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-light-secondary mb-2.5">
                01. Shape / Cut
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5">
                {SHAPE_OPTIONS.map((sh) => {
                  const active = selectedShape === sh;
                  return (
                    <button
                      key={sh}
                      type="button"
                      onClick={() => setSelectedShape(sh)}
                      className={`px-2 py-2 text-[11px] text-center border transition-colors ${
                        active
                          ? 'bg-light-primary text-light-on-primary border-light-primary font-semibold'
                          : 'bg-light-surface text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
                      }`}
                    >
                      {sh}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filter 2: Carat Range */}
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-light-secondary mb-2.5">
                02. Carat Weight
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {CARAT_RANGES.map((band) => {
                  const active = selectedCaratId === band.id;
                  return (
                    <button
                      key={band.id}
                      type="button"
                      onClick={() => setSelectedCaratId(band.id)}
                      className={`px-2.5 py-2 text-[11px] font-mono border transition-colors ${
                        active
                          ? 'bg-light-primary text-light-on-primary border-light-primary font-semibold'
                          : 'bg-light-surface text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
                      }`}
                    >
                      {band.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filter 3: Price Range Slider */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-light-secondary">
                  03. Price Ceiling
                </span>
                <span className="font-mono text-xs text-light-primary font-semibold tabular-nums">
                  Up to {formatPrice(maxPriceUsd)}
                </span>
              </div>
              <input
                type="range"
                min={3000}
                max={40000}
                step={500}
                value={maxPriceUsd}
                onChange={(e) => setMaxPriceUsd(Number(e.target.value))}
                className="w-full accent-light-primary"
              />
              <div className="flex justify-between text-[11px] font-mono text-light-on-surface-variant mt-1">
                <span>{formatPrice(3000)}</span>
                <span>{formatPrice(40000)}</span>
              </div>
            </div>

            {/* Filter 4: Lab Report & Reset */}
            <div className="flex flex-col justify-between gap-3">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-light-secondary mb-2.5">
                  04. Lab Report
                </p>
                <div className="grid grid-cols-4 gap-1.5">
                  {CERT_OPTIONS.map((cert) => {
                    const active = selectedCert === cert;
                    return (
                      <button
                        key={cert}
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        className={`py-2 text-[11px] font-mono border transition-colors ${
                          active
                            ? 'bg-light-secondary text-light-on-secondary border-light-secondary font-semibold'
                            : 'bg-light-surface text-light-on-surface-variant border-light-outline-variant hover:border-light-secondary'
                        }`}
                      >
                        {cert}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center justify-center gap-1.5 py-2 border border-light-outline-variant text-xs uppercase tracking-wider hover:border-light-primary transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Search
              </button>
            </div>
          </div>
        </section>

        {/* 6. Results Toolbar (Count + Grid/Table Toggle + Sort) */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs text-light-on-surface-variant">
            <span>
              <strong className="font-mono text-sm text-light-on-surface">{filteredStones.length}</strong>{' '}
              certified parcels available
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 text-light-primary">
              <ShieldCheck className="w-3.5 h-3.5" /> Conflict-Free Origin Verified
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="inline-flex border border-light-outline-variant bg-light-surface-container-lowest">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid View"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs ${
                  viewMode === 'grid'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                Grid
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                aria-label="Comparison Table View"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs ${
                  viewMode === 'table'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant'
                }`}
              >
                <TableIcon className="w-3.5 h-3.5" />
                Table
              </button>
            </div>

            <select
              aria-label="Sort search results"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-1.5 bg-light-surface-container-lowest border border-light-outline-variant text-xs font-mono focus:outline-none focus:border-light-primary"
            >
              <option value="featured">Featured Lots</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="carat-desc">Carat: Highest First</option>
            </select>
          </div>
        </div>

        {/* 7. Results Grid OR Comparison Table */}
        {filteredStones.length === 0 ? (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant p-12 text-center space-y-4">
            <p className="font-display text-2xl text-light-on-surface">
              No Stones Match Selected Criteria
            </p>
            <p className="text-xs text-light-on-surface-variant max-w-md mx-auto">
              Adjust your shape or budget filters, or inspect our full catalog across all certified gem varieties.
            </p>
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={resetAllFilters}
                className="px-5 py-2.5 bg-light-primary text-light-on-primary text-xs uppercase tracking-widest"
              >
                Reset Active Filters
              </button>
              <Link
                href="/all/basic-search"
                className="px-5 py-2.5 border border-light-outline-variant text-xs uppercase tracking-widest"
              >
                Search All Gemstones
              </Link>
            </div>
          </div>
        ) : viewMode === 'table' ? (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-light-outline-variant bg-light-surface-container-low text-[11px] font-mono uppercase tracking-wider text-light-secondary">
                  <th className="py-3.5 px-4">Gemstone Parcel</th>
                  <th className="py-3.5 px-4">Cut</th>
                  <th className="py-3.5 px-4">Carat</th>
                  <th className="py-3.5 px-4">Dimensions</th>
                  <th className="py-3.5 px-4">Color &amp; Clarity</th>
                  <th className="py-3.5 px-4">Origin / Lab</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant text-xs">
                {filteredStones.map((stone) => (
                  <tr key={stone.sku} className="hover:bg-light-surface-container-low/60">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={stone.img}
                          alt={stone.title}
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 object-cover bg-dark-surface-container-lowest shrink-0"
                        />
                        <div>
                          <p className="font-mono text-[11px] text-light-secondary">{stone.sku}</p>
                          <p className="font-display text-base text-light-on-surface">{stone.title}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">{stone.shape}</td>
                    <td className="py-3.5 px-4 font-mono tabular-nums">{stone.carat.toFixed(2)} ct</td>
                    <td className="py-3.5 px-4 font-mono">{stone.dimensionsMm}</td>
                    <td className="py-3.5 px-4">
                      <span className="block text-light-on-surface">{stone.colorGrade}</span>
                      <span className="text-light-on-surface-variant">{stone.clarityGrade}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="block">{stone.origin}</span>
                      <span className="font-mono text-[11px] text-light-primary">{stone.cert} · {stone.treatment}</span>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-semibold text-light-primary tabular-nums">
                      {formatPrice(stone.priceUsd)}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => inspectStone(stone)}
                          className="px-2.5 py-1.5 border border-light-outline-variant hover:border-light-primary"
                        >
                          Inspect
                        </button>
                        <Link
                          href={`/builder?sku=${encodeURIComponent(stone.sku)}`}
                          className="px-3 py-1.5 bg-light-primary text-light-on-primary whitespace-nowrap"
                        >
                          Build Ring
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStones.map((stone) => {
              const wish = isWishlisted(stone.sku);
              return (
                <div
                  key={stone.sku}
                  className="group bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors flex flex-col"
                >
                  <div className="relative aspect-[4/3] bg-dark-surface-container-lowest overflow-hidden">
                    <img
                      src={stone.img}
                      alt={stone.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <button
                      type="button"
                      onClick={() => toggleWishlist(stone)}
                      aria-label={`Save ${stone.title} to shortlist`}
                      className="absolute top-3 right-3 p-2 bg-dark-surface-container-lowest/80 text-white hover:text-dark-secondary"
                    >
                      <Heart className={`w-4 h-4 ${wish ? 'fill-current text-dark-secondary' : ''}`} />
                    </button>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-mono uppercase tracking-[0.1em] text-light-secondary">
                        {stone.sku} · {stone.cert} Certified · {stone.shape}
                      </p>
                      <h3 className="font-display text-2xl text-light-on-surface leading-snug">
                        {stone.title}
                      </h3>
                      <p className="text-xs text-light-on-surface-variant">
                        {stone.colorGrade} · {stone.dimensionsMm} · {stone.origin}
                      </p>
                      <p className="text-xs text-light-on-surface-variant inline-flex items-center gap-1 pt-0.5">
                        <Award className="w-3.5 h-3.5 text-light-primary shrink-0" />
                        {stone.treatment}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
                      <span className="font-mono text-lg text-light-primary font-semibold tabular-nums">
                        {formatPrice(stone.priceUsd)}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => inspectStone(stone)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 border border-light-outline-variant text-xs hover:border-light-primary"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Inspect
                        </button>
                        <Link
                          href={`/builder?sku=${encodeURIComponent(stone.sku)}`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-light-primary text-light-on-primary text-xs hover:bg-light-primary-container"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          Set in Ring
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
  );
}

export default function BasicSearchPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1360px] mx-auto px-6 py-20 text-center text-sm font-mono text-light-on-surface-variant">
          Loading Certified Basic Search Inventory...
        </div>
      }
    >
      <BasicSearchContent />
    </Suspense>
  );
}
