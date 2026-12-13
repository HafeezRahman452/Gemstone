'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Heart, ShoppingBag } from 'lucide-react';
import {
  GEM_CUTOUTS,
  SHAPE_CUTOUTS,
  VAULT_BY_GEM,
  VAULT_BY_SHAPE,
  type VaultItem,
} from '@/lib/gemstones';
import { IMAGES } from '@/lib/images';
import { useStore } from './StoreContext';

export function DualVaultSection() {
  const { addToCart, formatPrice, toggleWishlist, isWishlisted } = useStore();

  const [hoveredGem, setHoveredGem] = useState<string | null>(null);
  const [lockedGem, setLockedGem] = useState<string | null>(null);
  const [gemOffset, setGemOffset] = useState(0);

  const [hoveredShape, setHoveredShape] = useState<string | null>(null);
  const [lockedShape, setLockedShape] = useState<string | null>(null);
  const [shapeOffset, setShapeOffset] = useState(0);

  const activeGemKey = hoveredGem || lockedGem;
  const activeShapeKey = hoveredShape || lockedShape;

  const showGemDrawer = Boolean(activeGemKey) && !hoveredShape;
  const showShapeDrawer = Boolean(activeShapeKey) && !showGemDrawer;

  const gemItems = activeGemKey ? VAULT_BY_GEM[activeGemKey] || [] : [];
  const shapeItems = activeShapeKey ? VAULT_BY_SHAPE[activeShapeKey] || [] : [];

  const getVisible = (list: VaultItem[], offset: number) => {
    if (list.length === 0) return [];
    const out: VaultItem[] = [];
    for (let i = 0; i < Math.min(4, list.length); i++) {
      out.push(list[(offset + i) % list.length]);
    }
    return out;
  };

  const renderVaultCards = (items: VaultItem[]) =>
    items.map((item) => {
      const vaultSku = `VLT-${item.title.replace(/[^A-Za-z0-9]/g, '').slice(0, 8).toUpperCase()}`;
      const wishlisted = isWishlisted(vaultSku);
      const caratMatch = item.meta.match(/[\d.]+\s*ct(?:tw)?/i);
      const caratLabel = caratMatch ? caratMatch[0] : item.meta;
      return (
        <article
          key={item.title}
          className="relative bg-dark-surface-container-lowest/75 border border-dark-secondary/60 rounded-lg p-gutter-lg flex flex-col items-center text-center justify-between gap-gutter-sm h-full"
        >
          <button
            type="button"
            onClick={() => toggleWishlist(vaultSku)}
            aria-label={`Save ${item.title} to wishlist`}
            className="absolute top-gutter-md right-gutter-md text-dark-secondary hover:text-dark-on-surface transition-colors"
          >
            <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
          </button>

          <div className="w-full h-28 flex items-center justify-center overflow-hidden rounded-sm mt-gutter-xs">
            <img
              src={item.img}
              alt={item.title}
              referrerPolicy="no-referrer"
              className={`w-full h-full ${item.fit}`}
            />
          </div>

          <div className="flex flex-col items-center gap-1">
            <h4 className="font-display text-title-md text-dark-on-surface">{item.title}</h4>
            <span className="font-body text-body-md text-dark-on-surface-variant">{caratLabel}</span>
          </div>

          <div className="flex flex-col items-center gap-gutter-sm w-full pt-gutter-xs">
            <span className="font-body text-title-lg text-dark-on-surface tabular-nums">
              {formatPrice(item.priceNum)}
            </span>
            <button
              type="button"
              onClick={() =>
                addToCart({
                  id: vaultSku,
                  sku: vaultSku,
                  title: item.title,
                  meta: item.meta,
                  priceUsd: item.priceNum,
                  img: item.img,
                  setting: 'Signature Atelier Setting',
                })
              }
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-xs border border-dark-secondary text-dark-on-surface rounded-full hover:bg-dark-secondary hover:text-dark-on-secondary transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-dark-secondary group-hover:text-current" />
              <span className="font-body text-label-md">Add to Bag</span>
            </button>
          </div>
        </article>
      );
    });

  return (
    <section
      id="select-by-cut"
      className="relative overflow-hidden bg-light-primary text-light-on-primary border-b border-light-outline-variant"
    >
      <img
        src={IMAGES.emerald_silk_bg}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-85"
      />

      {/* 1. Shop by Gemstone Bar + Drawer */}
      <div
        className="relative z-10"
        onMouseLeave={() => {
          setHoveredGem(null);
        }}
      >
        <div className="py-gutter-xl px-4 md:px-page-margin">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-center gap-gutter-lg mb-gutter-xl">
              <span className="h-px w-14 md:w-20 bg-light-secondary" />
              <h2 className="font-display text-headline-md text-light-on-primary tracking-wide text-center">
                Shop by Gemstone
              </h2>
              <span className="h-px w-14 md:w-20 bg-light-secondary" />
            </div>

            <div className="grid grid-cols-4 lg:grid-cols-8 gap-gutter-md items-end">
              {GEM_CUTOUTS.map((gem) => {
                const active = activeGemKey === gem.name && showGemDrawer;
                return (
                  <button
                    key={gem.name}
                    type="button"
                    aria-pressed={lockedGem === gem.name}
                    onMouseEnter={() => {
                      setHoveredGem(gem.name);
                      setGemOffset(0);
                    }}
                    onClick={() => {
                      setLockedGem((prev) => (prev === gem.name ? null : gem.name));
                      setLockedShape(null);
                      setGemOffset(0);
                    }}
                    className="group flex flex-col items-center gap-gutter-xs text-center focus:outline-none cursor-pointer"
                  >
                    <span
                      className={`w-20 md:w-24 flex flex-col items-center transition-transform duration-state-change group-hover:scale-110 ${
                        active ? 'scale-105' : ''
                      }`}
                    >
                      <img
                        src={gem.img}
                        alt={gem.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 md:w-24 md:h-24 object-contain"
                      />
                      <img
                        src={gem.img}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className="w-16 h-8 md:w-24 md:h-12 object-contain scale-y-[-1] opacity-35 -mt-2 pointer-events-none select-none [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.65),transparent_75%)] [-webkit-mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.65),transparent_75%)]"
                      />
                    </span>
                    <span
                      className={`font-body text-label-sm pb-0.5 uppercase tracking-wider ${
                        active
                          ? 'text-light-inverse-primary border-b-2 border-light-secondary'
                          : 'text-light-on-primary'
                      }`}
                    >
                      {gem.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {showGemDrawer && gemItems.length > 0 && (
          <div className="py-gutter-lg px-4 md:px-page-margin">
            <div className="max-w-6xl mx-auto md:px-gutter-xl">
              <div className="flex items-center justify-center gap-gutter-lg mb-gutter-lg">
                <span className="h-px w-16 bg-dark-secondary/70" />
                <h3 className="font-display text-headline-md text-light-on-primary tracking-wide">
                  {activeGemKey}
                </h3>
                <span className="h-px w-16 bg-dark-secondary/70" />
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setGemOffset((o) => (o - 1 + gemItems.length) % gemItems.length)
                  }
                  aria-label="Previous gemstones"
                  className="hidden md:flex absolute -left-12 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-dark-surface-container-lowest/70 border border-dark-secondary text-dark-secondary items-center justify-center hover:bg-dark-secondary hover:text-dark-on-secondary transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
                  {renderVaultCards(getVisible(gemItems, gemOffset))}
                </div>

                <button
                  type="button"
                  onClick={() => setGemOffset((o) => (o + 1) % gemItems.length)}
                  aria-label="Next gemstones"
                  className="hidden md:flex absolute -right-12 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-dark-surface-container-lowest/70 border border-dark-secondary text-dark-secondary items-center justify-center hover:bg-dark-secondary hover:text-dark-on-secondary transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-gutter-md text-center">
                <Link
                  href={`/catalog?type=${encodeURIComponent(activeGemKey || '')}`}
                  className="font-body text-label-sm uppercase tracking-widest text-dark-secondary underline underline-offset-4 hover:text-white"
                >
                  Explore All {activeGemKey} Stones →
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2. Shop by Shape Bar + Drawer */}
      <div
        className="relative z-10"
        onMouseLeave={() => {
          setHoveredShape(null);
        }}
      >
        <div className="py-gutter-xl px-4 md:px-page-margin">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-center gap-gutter-lg mb-gutter-xl">
              <span className="h-px w-14 md:w-20 bg-light-secondary" />
              <h2 className="font-display text-headline-md text-light-on-primary tracking-wide text-center">
                Shop by Shape
              </h2>
              <span className="h-px w-14 md:w-20 bg-light-secondary" />
            </div>

            <div className="grid grid-cols-4 lg:grid-cols-8 gap-gutter-md items-end">
              {SHAPE_CUTOUTS.map((shape) => {
                const active = activeShapeKey === shape.name && showShapeDrawer;
                return (
                  <button
                    key={shape.name}
                    type="button"
                    aria-pressed={lockedShape === shape.name}
                    onMouseEnter={() => {
                      setHoveredShape(shape.name);
                      setShapeOffset(0);
                    }}
                    onClick={() => {
                      setLockedShape((prev) => (prev === shape.name ? null : shape.name));
                      setLockedGem(null);
                      setShapeOffset(0);
                    }}
                    className="group flex flex-col items-center gap-gutter-sm text-center focus:outline-none cursor-pointer"
                  >
                    <span
                      className={`w-20 h-20 md:w-24 md:h-24 flex items-center justify-center transition-transform duration-state-change group-hover:scale-110 ${
                        active ? 'scale-105' : ''
                      }`}
                    >
                      <img
                        src={shape.img}
                        alt={shape.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 md:w-20 md:h-20 object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
                      />
                    </span>
                    <span
                      className={`font-body text-label-sm pb-0.5 uppercase tracking-wider ${
                        active
                          ? 'text-light-inverse-primary border-b-2 border-light-secondary'
                          : 'text-light-on-primary'
                      }`}
                    >
                      {shape.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {showShapeDrawer && shapeItems.length > 0 && (
          <div className="py-gutter-lg px-4 md:px-page-margin">
            <div className="max-w-6xl mx-auto md:px-gutter-xl">
              <div className="flex items-center justify-center gap-gutter-lg mb-gutter-lg">
                <span className="h-px w-16 bg-dark-secondary/70" />
                <h3 className="font-display text-headline-md text-light-on-primary tracking-wide">
                  {activeShapeKey}
                </h3>
                <span className="h-px w-16 bg-dark-secondary/70" />
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setShapeOffset((o) => (o - 1 + shapeItems.length) % shapeItems.length)
                  }
                  aria-label="Previous shape gemstones"
                  className="hidden md:flex absolute -left-12 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-dark-surface-container-lowest/70 border border-dark-secondary text-dark-secondary items-center justify-center hover:bg-dark-secondary hover:text-dark-on-secondary transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
                  {renderVaultCards(getVisible(shapeItems, shapeOffset))}
                </div>

                <button
                  type="button"
                  onClick={() => setShapeOffset((o) => (o + 1) % shapeItems.length)}
                  aria-label="Next shape gemstones"
                  className="hidden md:flex absolute -right-12 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-dark-surface-container-lowest/70 border border-dark-secondary text-dark-secondary items-center justify-center hover:bg-dark-secondary hover:text-dark-on-secondary transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-gutter-md text-center">
                <Link
                  href={`/catalog?shape=${encodeURIComponent(activeShapeKey || '')}`}
                  className="font-body text-label-sm uppercase tracking-widest text-dark-secondary underline underline-offset-4 hover:text-white"
                >
                  View All {activeShapeKey} Stones →
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
