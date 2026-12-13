'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Heart,
  Leaf,
  RotateCcw,
  Star,
  Truck,
  Verified,
  Video,
} from 'lucide-react';
import { AppointmentBookingCard } from '@/components/AppointmentBookingCard';
import { DualVaultSection } from '@/components/DualVaultSection';
import { HeroAtelierSection } from '@/components/HeroAtelierSection';
import { useStore } from '@/components/StoreContext';
import {
  BIRTHSTONES,
  DIAMOND_SHAPES,
  GEMSTONES,
  HEIRLOOM_SHOWCASE,
  JOURNAL_GUIDES,
} from '@/lib/gemstones';
import { IMAGES } from '@/lib/images';

export default function HomePage() {
  const {
    formatPrice,
    setInspectedStone,
    toggleWishlist,
    isWishlisted,
    setActiveJournalGuide,
  } = useStore();

  // Gemstone Search Filters (Section 4)
  const [filterType, setFilterType] = useState('all');
  const [filterShape, setFilterShape] = useState('all');
  const [filterCert, setFilterCert] = useState('all');
  const [filterMaxPrice, setFilterMaxPrice] = useState('all');

  // Bespoke Atelier Showcase State (Section 5)
  const [activeHeirloom, setActiveHeirloom] = useState<'Sapphire' | 'Ruby' | 'Emerald'>('Emerald');

  // Shop Diamonds by Shape State (Section 6)
  const [activeDiamondShape, setActiveDiamondShape] = useState<(typeof DIAMOND_SHAPES)[number]>(
    DIAMOND_SHAPES[0]
  );

  const curatedStones = useMemo(() => {
    const coreSix = GEMSTONES.slice(0, 6);
    return coreSix.filter((stone) => {
      if (filterType !== 'all' && stone.type !== filterType) return false;
      if (filterShape !== 'all' && stone.shape !== filterShape) return false;
      if (filterCert !== 'all' && stone.cert !== filterCert) return false;
      if (filterMaxPrice !== 'all' && stone.price > Number(filterMaxPrice)) return false;
      return true;
    });
  }, [filterType, filterShape, filterCert, filterMaxPrice]);

  const heirloom = HEIRLOOM_SHOWCASE[activeHeirloom];

  const resetSearchFilters = () => {
    setFilterType('all');
    setFilterShape('all');
    setFilterCert('all');
    setFilterMaxPrice('all');
  };

  return (
    <main>
      {/* 1. Hero Editorial Banner */}
      <HeroAtelierSection />

      {/* 2. Trust & Certification Strip */}
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant py-gutter-lg px-4 md:px-page-margin">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-gutter-lg items-center">
          <div className="flex items-center gap-gutter-sm">
            <Verified className="w-5 h-5 text-light-secondary shrink-0" />
            <div className="flex flex-col">
              <span className="font-body text-label-md text-light-on-surface uppercase">
                All Gems Certified
              </span>
              <span className="font-body text-label-sm text-light-on-surface-variant">
                GIA, IGI, AGL &amp; Gübelin
              </span>
            </div>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <Leaf className="w-5 h-5 text-light-secondary shrink-0" />
            <div className="flex flex-col">
              <span className="font-body text-label-md text-light-on-surface uppercase">
                100% Conflict-Free
              </span>
              <span className="font-body text-label-sm text-light-on-surface-variant">
                Ethically Sourced Origins
              </span>
            </div>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <Truck className="w-5 h-5 text-light-secondary shrink-0" />
            <div className="flex flex-col">
              <span className="font-body text-label-md text-light-on-surface uppercase">
                Free Insured Shipping
              </span>
              <span className="font-body text-label-sm text-light-on-surface-variant">
                Worldwide Express Courier
              </span>
            </div>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <Award className="w-5 h-5 text-light-secondary shrink-0" />
            <div className="flex flex-col">
              <span className="font-body text-label-md text-light-on-surface uppercase">
                Lifetime Warranty
              </span>
              <span className="font-body text-label-sm text-light-on-surface-variant">
                Craftsmanship Guarantee
              </span>
            </div>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <Star className="w-5 h-5 text-light-secondary fill-current shrink-0" />
            <div className="flex flex-col">
              <span className="font-body text-label-md text-light-on-surface uppercase tabular-nums">
                4.9 / 5 Rating
              </span>
              <span className="font-body text-label-sm text-light-on-surface-variant tabular-nums">
                4,670+ Verified Reviews
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Dual Interactive Vault */}
      <DualVaultSection />

      {/* 4. Precision Gemological Search & Curated Loose Gemstones */}
      <section id="gemstone-search" className="py-section px-4 md:px-page-margin bg-light-surface">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <span className="font-body text-label-md text-light-secondary uppercase tracking-widest">
                Precision Gemological Search
              </span>
              <h2 className="font-display text-headline-lg text-light-on-surface mt-gutter-xs">
                Certified Loose Gemstones
              </h2>
            </div>
            <Link
              href="/catalog"
              className="inline-flex items-center gap-1.5 font-body text-label-lg text-light-primary uppercase tracking-wider underline underline-offset-4 hover:text-light-secondary"
            >
              <span>View Full Inventory (14,200+)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Interactive Filter Bar */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg mb-gutter-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-end">
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="filter-type" className="font-body text-label-sm text-light-on-surface-variant uppercase">
                Gemstone Type
              </label>
              <select
                id="filter-type"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full px-gutter-md py-gutter-sm bg-light-surface-container-low border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              >
                <option value="all">All Gemstones</option>
                <option value="Sapphire">Sapphire</option>
                <option value="Ruby">Ruby</option>
                <option value="Emerald">Emerald</option>
                <option value="Paraiba">Paraiba Tourmaline</option>
                <option value="Padparadscha">Padparadscha</option>
                <option value="Tanzanite">Tanzanite</option>
              </select>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="filter-shape" className="font-body text-label-sm text-light-on-surface-variant uppercase">
                Cut Shape
              </label>
              <select
                id="filter-shape"
                value={filterShape}
                onChange={(e) => setFilterShape(e.target.value)}
                className="w-full px-gutter-md py-gutter-sm bg-light-surface-container-low border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              >
                <option value="all">All Shapes</option>
                <option value="Oval">Oval</option>
                <option value="Emerald">Emerald Cut</option>
                <option value="Pear">Pear</option>
                <option value="Radiant">Radiant</option>
              </select>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="filter-cert" className="font-body text-label-sm text-light-on-surface-variant uppercase">
                Lab Report
              </label>
              <select
                id="filter-cert"
                value={filterCert}
                onChange={(e) => setFilterCert(e.target.value)}
                className="w-full px-gutter-md py-gutter-sm bg-light-surface-container-low border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              >
                <option value="all">Any Certificate</option>
                <option value="GIA">GIA</option>
                <option value="AGL">AGL</option>
                <option value="IGI">IGI</option>
              </select>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="filter-price" className="font-body text-label-sm text-light-on-surface-variant uppercase">
                Max Price
              </label>
              <select
                id="filter-price"
                value={filterMaxPrice}
                onChange={(e) => setFilterMaxPrice(e.target.value)}
                className="w-full px-gutter-md py-gutter-sm bg-light-surface-container-low border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              >
                <option value="all">Any Price</option>
                <option value="5000">Under $5,000</option>
                <option value="8000">Under $8,000</option>
                <option value="15000">Under $15,000</option>
              </select>
            </div>

            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                Showing {curatedStones.length}
              </span>
              <button
                type="button"
                onClick={resetSearchFilters}
                className="inline-flex items-center gap-1 px-gutter-md py-gutter-sm border border-light-outline-variant rounded-sm font-body text-label-md text-light-on-surface hover:bg-light-surface-container cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* 3x2 Curated Gemstone Grid */}
          {curatedStones.length === 0 ? (
            <div className="text-center py-section bg-light-surface-container-lowest border border-light-outline-variant rounded-sm">
              <p className="font-display text-headline-md text-light-on-surface">
                No matching stones in this curated selection.
              </p>
              <button
                type="button"
                onClick={resetSearchFilters}
                className="mt-gutter-md px-gutter-lg py-gutter-sm bg-light-primary text-light-on-primary rounded-sm font-body text-label-md uppercase tracking-wider"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
              {curatedStones.map((stone) => {
                const wishlisted = isWishlisted(stone.sku);
                return (
                  <article
                    key={stone.sku}
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col justify-between transition-colors duration-state-change hover:border-light-secondary"
                  >
                    <div
                      onClick={() => setInspectedStone(stone)}
                      className="relative h-64 overflow-hidden bg-light-surface-container-low cursor-pointer group"
                    >
                      <img
                        src={stone.img}
                        alt={stone.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span
                        className={`absolute top-gutter-md left-gutter-md px-gutter-sm py-1 rounded-sm font-body text-label-sm uppercase tracking-wider ${
                          stone.badgeVariant === 'dark'
                            ? 'bg-light-inverse-surface text-light-inverse-on-surface'
                            : stone.badgeVariant === 'primary'
                            ? 'bg-light-primary text-light-on-primary'
                            : 'bg-light-secondary text-light-on-secondary'
                        }`}
                      >
                        {stone.badgeLabel}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(stone.sku);
                        }}
                        aria-label={`Save ${stone.title} to wishlist`}
                        className="absolute top-gutter-md right-gutter-md w-9 h-9 rounded-full bg-light-surface-container-lowest/90 flex items-center justify-center text-light-on-surface hover:text-light-secondary cursor-pointer"
                      >
                        <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current text-light-secondary' : ''}`} />
                      </button>
                      {stone.video && (
                        <div className="absolute bottom-gutter-sm left-gutter-md inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-black/65 text-white font-body text-[11px]">
                          <Video className="w-3 h-3" />
                          <span>360° HD</span>
                        </div>
                      )}
                    </div>

                    <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1 justify-between">
                      <div>
                        <span className="font-body text-label-sm text-light-secondary uppercase tracking-wider">
                          {stone.certBadgeText}
                        </span>
                        <h3 className="font-body text-title-lg font-normal text-light-on-surface mt-1">
                          {stone.title}
                        </h3>
                        <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs">
                          {stone.carat.toFixed(2)} ct · {stone.shape} · {stone.dimensions}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-gutter-md border-t border-light-outline-variant">
                        <div className="flex flex-col">
                          <span className="font-mono text-title-lg font-medium text-light-primary tabular-nums">
                            {formatPrice(stone.price)}
                          </span>
                          <span className="font-mono text-mono-sm text-light-outline">{stone.sku}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setInspectedStone(stone)}
                          className="inline-flex items-center justify-center px-gutter-md py-gutter-sm bg-light-primary text-light-on-primary rounded-sm font-body text-label-md uppercase tracking-wider hover:bg-light-secondary transition-colors cursor-pointer"
                        >
                          Inspect Stone
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 5. Bespoke Atelier Showcase */}
      <section
        id="bespoke"
        className="py-section px-4 md:px-page-margin bg-light-surface-container-low border-y border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col items-center gap-gutter-sm">
            <span className="font-body text-label-md text-light-secondary uppercase tracking-widest">
              Bespoke Atelier · Handpicked &amp; Handcrafted
            </span>
            <h2 className="font-display text-display-md text-light-on-surface text-balance">
              Create Your Own Heirloom Piece
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Pair any certified loose gemstone from our vault with a signature solitaire, three-stone, or halo setting—crafted in recycled 18k gold or platinum by our master jewelers.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Left Column */}
            <div className="lg:col-span-3 flex flex-row lg:flex-col justify-between lg:justify-start gap-gutter-lg lg:gap-gutter-xl lg:pl-gutter-md">
              {(['Sapphire', 'Ruby', 'Emerald'] as const).map((tabKey) => {
                const tab = HEIRLOOM_SHOWCASE[tabKey];
                const active = activeHeirloom === tabKey;
                return (
                  <button
                    key={tabKey}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveHeirloom(tabKey)}
                    className={`group text-left flex flex-col gap-gutter-xs transition-colors cursor-pointer ${
                      active
                        ? 'text-light-primary'
                        : 'text-light-on-surface-variant hover:text-light-primary'
                    }`}
                  >
                    <span className="font-mono text-mono-sm tracking-wider">{tab.index}</span>
                    <span className="font-display text-headline-md md:text-headline-lg">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Center Column */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[420px] h-[460px] md:h-[500px] rounded-lg overflow-hidden border border-light-outline-variant bg-light-primary">
                <img
                  src={heirloom.img}
                  alt={heirloom.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
                <Link
                  href={`/catalog?type=${encodeURIComponent(heirloom.filterType)}`}
                  className="absolute bottom-gutter-md left-gutter-md right-gutter-md bg-light-surface-container-lowest/95 border border-light-outline-variant rounded-full p-gutter-sm flex items-center justify-between gap-gutter-sm hover:bg-light-surface-container-lowest transition-colors"
                >
                  <div className="flex items-center gap-gutter-sm min-w-0">
                    <span className="w-10 h-10 rounded-full bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center shrink-0 overflow-hidden">
                      <img
                        src={heirloom.thumb}
                        alt={heirloom.title}
                        referrerPolicy="no-referrer"
                        className="w-8 h-8 object-contain"
                      />
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="font-body text-label-md text-light-on-surface truncate">
                        {heirloom.title}
                      </span>
                      <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                        {formatPrice(heirloom.price)}
                      </span>
                    </div>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-4 flex flex-col gap-gutter-lg items-start">
              <span className="font-body text-label-md text-light-secondary uppercase tracking-widest">
                {heirloom.eyebrow}
              </span>
              <h3 className="font-display text-headline-lg text-light-on-surface">{heirloom.heading}</h3>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                {heirloom.desc}
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <Link
                  href={`/catalog?type=${encodeURIComponent(heirloom.filterType)}`}
                  className="inline-flex items-center justify-center px-gutter-lg py-gutter-md bg-light-primary text-light-on-primary rounded-sm font-body text-label-lg uppercase tracking-wider hover:bg-light-secondary transition-colors"
                >
                  {heirloom.cta}
                </Link>
                <Link
                  href="/appointments"
                  className="inline-flex items-center justify-center px-gutter-lg py-gutter-md border border-light-primary text-light-primary rounded-sm font-body text-label-lg uppercase tracking-wider hover:bg-light-primary hover:text-light-on-primary transition-colors"
                >
                  Book Atelier Call
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Shop Diamonds by Shape */}
      <section
        id="diamonds-by-shape"
        className="py-section px-4 md:px-page-margin bg-light-surface-container-lowest border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-4 flex flex-col items-center text-center gap-gutter-md">
            <h2 className="font-display text-headline-lg text-light-on-surface text-balance">
              Shop Diamonds by Shape
            </h2>
            <Link
              href={`/catalog?shape=${encodeURIComponent(activeDiamondShape.name)}`}
              className="block w-full max-w-[320px] group"
            >
              <img
                src={activeDiamondShape.ringImg}
                alt={`Platinum solitaire ring with ${activeDiamondShape.name}-cut diamond`}
                referrerPolicy="no-referrer"
                className="w-full h-44 object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
            <span className="font-body text-label-sm text-light-secondary uppercase tracking-widest">
              {activeDiamondShape.name} Solitaire
            </span>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-gutter-lg gap-y-gutter-xl">
            {DIAMOND_SHAPES.map((shape) => {
              const selected = activeDiamondShape.name === shape.name;
              return (
                <Link
                  key={shape.name}
                  href={`/catalog?shape=${encodeURIComponent(shape.name)}`}
                  onMouseEnter={() => setActiveDiamondShape(shape)}
                  className="group flex flex-col items-center gap-gutter-sm text-center"
                >
                  <span className="w-20 h-20 flex items-center justify-center">
                    <img
                      src={shape.cutout}
                      alt={`${shape.name} diamond`}
                      referrerPolicy="no-referrer"
                      className={`w-16 h-16 object-contain transition-transform duration-200 group-hover:scale-110 ${
                        selected ? 'scale-110' : ''
                      }`}
                    />
                  </span>
                  <span
                    className={`font-body text-body-md transition-colors ${
                      selected
                        ? 'text-light-primary font-semibold'
                        : 'text-light-on-surface-variant group-hover:text-light-primary'
                    }`}
                  >
                    {shape.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Private Sourcing Banner */}
      <section className="py-section px-4 md:px-page-margin bg-light-surface">
        <div className="max-w-7xl mx-auto relative rounded-sm overflow-hidden border border-light-outline-variant">
          <img
            src={IMAGES.emerald_showcase}
            alt="Curated collection of loose sapphires, emeralds, rubies, and citrines on warm marble"
            referrerPolicy="no-referrer"
            className="w-full h-[360px] object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-light-primary via-light-primary/85 to-transparent flex items-center">
            <div className="max-w-xl p-gutter-xl flex flex-col gap-gutter-md text-light-on-primary">
              <span className="font-body text-label-md text-light-inverse-primary uppercase tracking-widest">
                Private Sourcing
              </span>
              <h2 className="font-display text-headline-lg text-light-on-primary">
                Rare Pairings &amp; Collector Parcels
              </h2>
              <p className="font-body text-body-md text-light-inverse-on-surface text-pretty">
                Looking for a calibrated pair of Burma rubies or an unheated Kashmir-hue sapphire? Our gemologists source directly from mines and private vaults worldwide.
              </p>
              <div className="pt-gutter-xs">
                <Link
                  href="/appointments"
                  className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-on-primary uppercase tracking-wider underline underline-offset-4 hover:text-light-inverse-primary"
                >
                  <span>Request Private Sourcing</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Shop by Birthstone */}
      <section
        id="birthstones"
        className="py-section px-4 md:px-page-margin bg-light-surface-container-low border-t border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <span className="font-body text-label-md text-light-secondary uppercase tracking-widest">
                Twelve Months of Colour
              </span>
              <h2 className="font-display text-headline-lg text-light-on-surface mt-gutter-xs">
                Shop by Birthstone
              </h2>
            </div>
            <Link
              href="/catalog"
              className="font-body text-label-md text-light-primary uppercase tracking-wider underline underline-offset-4"
            >
              View All Birthstones
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-gutter-md">
            {BIRTHSTONES.map((b) => (
              <Link
                key={b.month}
                href={`/catalog?type=${encodeURIComponent(b.filterType)}`}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-md hover:border-light-primary transition-colors"
              >
                <span className="font-body text-label-sm text-light-secondary uppercase">
                  {b.month}
                </span>
                <p className="font-body text-title-md text-light-on-surface mt-gutter-xs">
                  {b.stone}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. The Zambial Journal */}
      <section id="journal" className="py-section px-4 md:px-page-margin bg-light-surface">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-gutter-xl">
            <div>
              <span className="font-body text-label-md text-light-secondary uppercase tracking-widest">
                Gemological Education
              </span>
              <h2 className="font-display text-headline-lg text-light-on-surface mt-gutter-xs">
                The Zambial Journal
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
            {JOURNAL_GUIDES.map((guide) => (
              <article
                key={guide.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-md h-full"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-body text-label-sm text-light-secondary uppercase">
                    {guide.category}
                  </span>
                  <h3 className="font-display text-headline-md text-light-on-surface">
                    {guide.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {guide.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveJournalGuide(guide)}
                  className="self-start font-body text-label-md text-light-primary uppercase tracking-wider underline underline-offset-4 hover:text-light-secondary cursor-pointer"
                >
                  Read Guide
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Book Your Appointment */}
      <section
        id="book-appointment"
        className="relative bg-gradient-to-b from-light-secondary-container/25 via-light-surface-container-low to-light-surface-container-low border-t border-light-outline-variant py-section px-4 md:px-page-margin"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-gutter-xl flex flex-col items-center gap-gutter-xs">
            <h2 className="font-display text-display-md text-light-on-surface">
              Book Your Appointment
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Discuss jewelry design ideas one-on-one or inspect certified loose gemstones live with our Fifth Avenue gemologists.
            </p>
          </div>

          <AppointmentBookingCard />
        </div>
      </section>
    </main>
  );
}
