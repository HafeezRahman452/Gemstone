'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Eye, Heart } from 'lucide-react';
import {
  GEMSTONES,
  gemTypeToSlug,
  VAULT_BY_GEM,
  VAULT_BY_SHAPE,
} from '@/lib/gemstones';
import { useStore } from './StoreContext';

export function DualVaultSection() {
  const [selectedGemTab, setSelectedGemTab] = useState(VAULT_BY_GEM[0].id);
  const [selectedShapeTab, setSelectedShapeTab] = useState(VAULT_BY_SHAPE[0].id);
  const { formatPrice, inspectStone, toggleWishlist, isWishlisted } = useStore();

  const currentGemTab =
    VAULT_BY_GEM.find((t) => t.id === selectedGemTab) ?? VAULT_BY_GEM[0];
  const currentShapeTab =
    VAULT_BY_SHAPE.find((t) => t.id === selectedShapeTab) ?? VAULT_BY_SHAPE[0];

  const handleInspect = (sku: string) => {
    const matched = GEMSTONES.find((g) => g.sku === sku);
    if (matched) inspectStone(matched);
  };

  return (
    <div id="gemstone-search" className="space-y-16">
      {/* Vault Explorer 1: By Gemstone Variety */}
      <section className="max-w-[1320px] mx-auto px-6 lg:px-8 pt-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-light-outline-variant">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-light-secondary mb-2">
              Curated Mineral Vault
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-light-on-surface">
              Explore Loose Gemstones by Species
            </h2>
          </div>
          <Link
            href={`/${gemTypeToSlug(currentGemTab.id)}/basic-search`}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-light-primary hover:text-light-secondary transition-colors whitespace-nowrap"
          >
            Search {currentGemTab.label} Vault
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Interactive Species Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto py-5 no-scrollbar">
          {VAULT_BY_GEM.map((tab) => {
            const active = tab.id === selectedGemTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedGemTab(tab.id)}
                className={`px-4 py-2 text-xs tracking-[0.08em] uppercase whitespace-nowrap shrink-0 border transition-colors ${
                  active
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary hover:text-light-on-surface'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 3-Column Card Grid — zero duplicate images, heading-matched */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentGemTab.items.map((item) => {
            const stoneObj = GEMSTONES.find((g) => g.sku === item.sku);
            const wish = isWishlisted(item.sku);
            const targetHref = `/${gemTypeToSlug(item.type)}/basic-search?sku=${encodeURIComponent(item.sku)}`;
            return (
              <div
                key={`${currentGemTab.id}_${item.sku}_${item.img}`}
                className="group bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors flex flex-col"
              >
                <Link
                  href={targetHref}
                  className="relative aspect-[4/3] bg-dark-surface-container-lowest overflow-hidden block"
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4 relative">
                  {stoneObj && (
                    <button
                      type="button"
                      onClick={() => toggleWishlist(stoneObj)}
                      aria-label={`Save ${item.title} to shortlist`}
                      className="absolute top-4 right-4 p-1.5 text-light-on-surface-variant hover:text-light-secondary transition-colors"
                    >
                      <Heart className={`w-4 h-4 ${wish ? 'fill-current text-light-secondary' : ''}`} />
                    </button>
                  )}
                  <div className="pr-7">
                    <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-light-on-surface-variant mb-1">
                      {item.sku} · {item.spec}
                    </p>
                    <Link href={targetHref} className="block">
                      <h3 className="font-display text-xl text-light-on-surface group-hover:text-light-primary transition-colors leading-snug">
                        {item.title}
                      </h3>
                    </Link>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant">
                    <span className="font-mono text-base text-light-on-surface tabular-nums font-medium">
                      {formatPrice(item.priceUsd)}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleInspect(item.sku)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-light-outline-variant text-light-on-surface hover:border-light-primary transition-colors whitespace-nowrap"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Inspect
                      </button>
                      <Link
                        href={targetHref}
                        className="px-3 py-1.5 text-xs bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors whitespace-nowrap"
                      >
                        Basic Search
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Vault Explorer 2: By Architectural Shape */}
      <section className="max-w-[1320px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-light-outline-variant">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-light-secondary mb-2">
              Lapidary Geometry
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-light-on-surface">
              Shop Certified Stones by Silhouette
            </h2>
          </div>
          <Link
            href={`/catalog?shape=${encodeURIComponent(currentShapeTab.label)}`}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-light-primary hover:text-light-secondary transition-colors whitespace-nowrap"
          >
            Browse All {currentShapeTab.label}s
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto py-5 no-scrollbar">
          {VAULT_BY_SHAPE.map((tab) => {
            const active = tab.id === selectedShapeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedShapeTab(tab.id)}
                className={`px-4 py-2 text-xs tracking-[0.08em] uppercase whitespace-nowrap shrink-0 border transition-colors ${
                  active
                    ? 'bg-light-secondary text-light-on-secondary border-light-secondary'
                    : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-secondary hover:text-light-on-surface'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentShapeTab.items.map((item) => {
            const targetHref = `/${gemTypeToSlug(item.type)}/basic-search?sku=${encodeURIComponent(item.sku)}`;
            return (
              <Link
                key={`${currentShapeTab.id}_${item.sku}`}
                href={targetHref}
                className="group bg-light-surface-container-low border border-light-outline-variant hover:border-light-secondary transition-colors p-4 flex items-center gap-4"
              >
                <div className="w-24 h-24 shrink-0 bg-dark-surface-container-lowest overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <p className="text-[11px] font-mono text-light-on-surface-variant truncate">
                    {item.sku} · {item.spec}
                  </p>
                  <h3 className="font-display text-lg text-light-on-surface group-hover:text-light-primary transition-colors truncate">
                    {item.title}
                  </h3>
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-mono text-sm text-light-primary tabular-nums font-medium">
                      {formatPrice(item.priceUsd)}
                    </span>
                    <span className="text-xs uppercase tracking-wider text-light-secondary font-semibold">
                      Explore →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
