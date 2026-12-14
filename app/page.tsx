'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Award, BookOpen, ShieldCheck, Sparkles } from 'lucide-react';
import { HeroAtelierSection } from '@/components/HeroAtelierSection';
import { DualVaultSection } from '@/components/DualVaultSection';
import {
  GEMSTONES,
  gemTypeToSlug,
  HEIRLOOM_SHOWCASE,
  JOURNAL_GUIDES,
} from '@/lib/gemstones';
import { IMAGES } from '@/lib/images';
import { useStore } from '@/components/StoreContext';

export default function HomePage() {
  const { formatPrice, inspectStone, openJournal } = useStore();

  return (
    <div className="bg-light-surface pb-20">
      {/* 1. Hero Focal Anchor */}
      <HeroAtelierSection />

      {/* 2. Dual Interactive Gemstone & Silhouette Vault */}
      <DualVaultSection />

      {/* 3. Editorial Bespoke Atelier & 3-Step Ring Studio Feature */}
      <section className="max-w-[1320px] mx-auto px-6 lg:px-8 pt-20">
        <div className="bg-light-surface-container-low border border-light-outline-variant grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden">
          <div className="lg:col-span-5 relative min-h-[360px] bg-dark-surface-container-lowest">
            <img
              src={IMAGES.bespokeEmeraldLady}
              alt="Collector wearing bespoke Zambian emerald fine jewelry"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-light-secondary">
              <Sparkles className="w-4 h-4" />
              Make Your Own Heirloom Ring
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-tight text-light-on-surface text-balance">
              Crafted Around Your Certified Center Stone
            </h2>
            <p className="text-sm sm:text-base text-light-on-surface-variant leading-relaxed max-w-xl">
              Begin by reserving a loose GIA or AGL certified stone, choose platinum or 18K champagne gold proportions, review photorealistic CAD geometry within 48 hours, and save drafts directly to your Vault.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-light-outline-variant">
              <div>
                <span className="font-mono text-xs text-light-secondary block">01. Select Parcel</span>
                <span className="text-sm font-medium text-light-on-surface">Origin &amp; Report</span>
              </div>
              <div>
                <span className="font-mono text-xs text-light-secondary block">02. Select Mount</span>
                <span className="text-sm font-medium text-light-on-surface">Platinum or 18K Gold</span>
              </div>
              <div>
                <span className="font-mono text-xs text-light-secondary block">03. Finalize CAD</span>
                <span className="text-sm font-medium text-light-on-surface">Sizing &amp; Engraving</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/builder"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-light-primary text-light-on-primary text-xs font-semibold uppercase tracking-[0.14em] hover:bg-light-primary-container transition-colors"
              >
                Launch 3-Step Studio
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/appointments"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-light-outline-variant text-light-on-surface text-xs uppercase tracking-[0.14em] hover:border-light-primary transition-colors"
              >
                Meet a Gemologist
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Heirloom Showcase Grid */}
      <section className="max-w-[1320px] mx-auto px-6 lg:px-8 pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-light-outline-variant">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-light-secondary mb-2">
              Signature Archive
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-light-on-surface">
              Preset Fine Jewelry &amp; Commissions
            </h2>
          </div>
          <Link
            href="/jewelry"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-light-primary hover:text-light-secondary transition-colors"
          >
            Browse Ready Fine Jewelry →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
          {HEIRLOOM_SHOWCASE.map((item, idx) => {
            const linkedStone = GEMSTONES.find((g) => g.sku === item.sku) ?? GEMSTONES[0];
            const searchHref = `/${gemTypeToSlug(item.type)}/basic-search?sku=${encodeURIComponent(item.sku)}`;
            return (
              <div
                key={`${item.sku}_${idx}`}
                className="group bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors flex flex-col"
              >
                <Link
                  href={searchHref}
                  className="aspect-square overflow-hidden bg-dark-surface-container-lowest block"
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <Link href={searchHref}>
                      <h3 className="font-display text-xl text-light-on-surface group-hover:text-light-primary transition-colors">
                        {item.title}
                      </h3>
                    </Link>
                    <p className="text-xs text-light-on-surface-variant mt-1">{item.subtitle}</p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant">
                    <span className="font-mono text-sm text-light-primary tabular-nums font-medium">
                      {formatPrice(item.priceUsd)}
                    </span>
                    <button
                      type="button"
                      onClick={() => inspectStone(linkedStone)}
                      className="text-xs uppercase tracking-wider font-semibold text-light-secondary hover:text-light-primary"
                    >
                      Quick View
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Gemological Provenance & Collector Guides */}
      <section className="max-w-[1320px] mx-auto px-6 lg:px-8 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-light-secondary">
              Gemological Education
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-light-on-surface">
              Standards of Provenance &amp; Clarity
            </h2>
            <p className="text-sm text-light-on-surface-variant leading-relaxed">
              Informed collectors make the strongest acquisitions. Read our New York bench monographs on emerald oil transparency, corundum heat disclosure, and custom ring wearability.
            </p>
            <div className="pt-2 space-y-2 text-xs text-light-on-surface">
              <p className="flex items-center gap-2">
                <Award className="w-4 h-4 text-light-secondary" /> GIA &amp; AGL Dual Origin Reporting
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-light-secondary" /> Conflict-Free Artisanal &amp; Kagem Parcels
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {JOURNAL_GUIDES.map((guide, idx) => (
              <button
                key={guide.id}
                type="button"
                onClick={() => openJournal(idx)}
                className="p-6 bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-left flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-2.5">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-light-secondary">
                    <BookOpen className="w-3.5 h-3.5" /> {guide.readTime}
                  </span>
                  <h3 className="font-display text-xl text-light-on-surface leading-snug">
                    {guide.title}
                  </h3>
                  <p className="text-xs text-light-on-surface-variant leading-relaxed">
                    {guide.summary}
                  </p>
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-light-primary">
                  Read Monograph →
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
