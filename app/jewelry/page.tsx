'use client';

import React, { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Award, ShieldCheck, ShoppingBag, Sparkles } from 'lucide-react';
import { gemTypeToSlug, PRESET_JEWELRY } from '@/lib/gemstones';
import { useStore } from '@/components/StoreContext';

const CATEGORIES = ['All', 'Rings', 'Pendants', 'Earrings'] as const;
const METALS = ['All', 'Platinum 950', '18K Yellow Gold'] as const;

function JewelryContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';
  const [prevCat, setPrevCat] = useState(initialCat);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCat);
  const [selectedMetal, setSelectedMetal] = useState<string>('All');

  if (initialCat !== prevCat) {
    setPrevCat(initialCat);
    setSelectedCategory(initialCat);
  }

  const { formatPrice, addToBag } = useStore();

  const filtered = useMemo(() => {
    return PRESET_JEWELRY.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (selectedMetal !== 'All' && item.metal !== selectedMetal) return false;
      return true;
    });
  }, [selectedCategory, selectedMetal]);

  return (
    <div className="bg-light-surface pb-20">
      <div className="bg-dark-surface-container-lowest text-dark-on-surface border-b border-dark-outline-variant">
        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-dark-secondary">
              Preset &amp; Ready-to-Ship Creations
            </p>
            <h1 className="font-display text-4xl sm:text-5xl">
              Fine Colored Gemstone Jewelry
            </h1>
            <p className="text-sm text-dark-on-surface-variant leading-relaxed">
              Handcrafted Fifth Avenue rings, solitaire diamond-accented pendants, and matched sapphire drop earrings ready for immediate insured dispatch.
            </p>
          </div>
          <Link
            href="/builder"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-dark-secondary text-dark-on-secondary text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
          >
            <Sparkles className="w-4 h-4" />
            Make Your Own Ring
          </Link>
        </div>
      </div>

      <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-8">
        {/* Category & Metal Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-light-outline-variant">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs uppercase tracking-wider border transition-colors ${
                  selectedCategory === cat
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
                }`}
              >
                {cat === 'All' ? 'All Fine Jewelry' : cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-light-on-surface-variant">
              Metal:
            </span>
            {METALS.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setSelectedMetal(m)}
                className={`px-3 py-1.5 text-xs border transition-colors ${
                  selectedMetal === m
                    ? 'bg-light-secondary text-light-on-secondary border-light-secondary'
                    : 'border-light-outline-variant text-light-on-surface-variant hover:border-light-secondary'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Preset Jewelry Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((piece) => {
            const gemSearchHref = `/${gemTypeToSlug(piece.gemstoneType)}/basic-search?sku=${encodeURIComponent(piece.sku)}`;
            return (
              <div
                key={piece.id}
                className="group bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors flex flex-col"
              >
                <Link
                  href={gemSearchHref}
                  className="aspect-[4/3] bg-dark-surface-container-lowest overflow-hidden block"
                >
                  <img
                    src={piece.img}
                    alt={piece.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-light-secondary">
                      {piece.category} · {piece.metal} · {piece.cert}
                    </p>
                    <h2 className="font-display text-2xl text-light-on-surface leading-snug">
                      {piece.title}
                    </h2>
                    <p className="text-xs text-light-on-surface-variant leading-relaxed">
                      {piece.description}
                    </p>
                    <div className="pt-1 flex flex-wrap items-center gap-3 text-[11px] text-light-on-surface">
                      <span className="inline-flex items-center gap-1">
                        <Award className="w-3.5 h-3.5 text-light-primary" />
                        {piece.caratTotal}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-light-primary" />
                        Ready to Dispatch
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-light-outline-variant space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-light-on-surface-variant">Completed Piece Price</span>
                      <span className="font-mono text-lg font-semibold text-light-primary tabular-nums">
                        {formatPrice(piece.priceUsd)}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          addToBag({
                            sku: piece.id,
                            title: piece.title,
                            setting: `${piece.category} · ${piece.metal} · ${piece.caratTotal}`,
                            priceUsd: piece.priceUsd,
                            img: piece.img,
                          })
                        }
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-light-primary text-light-on-primary text-xs font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        Acquire Piece
                      </button>

                      <Link
                        href={gemSearchHref}
                        className="inline-flex items-center justify-center px-3 py-2.5 border border-light-outline-variant text-xs uppercase tracking-wider hover:border-light-primary transition-colors text-center"
                      >
                        Explore Stone
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function JewelryPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1320px] mx-auto px-6 py-20 text-center text-sm font-mono text-light-on-surface-variant">
          Loading Preset Fine Jewelry Collection...
        </div>
      }
    >
      <JewelryContent />
    </Suspense>
  );
}
