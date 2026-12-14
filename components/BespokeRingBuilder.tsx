'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  BookmarkPlus,
  Check,
  Gem,
  Layers,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { GEMSTONES, type Gemstone } from '@/lib/gemstones';
import {
  calculateBespokeQuote,
  METAL_OPTIONS,
  RING_SIZES,
  SETTING_STYLES,
  SIDE_STONE_OPTIONS,
  type CustomQuoteBreakdown,
  type MetalTypeId,
  type SettingStyleId,
  type SideStoneId,
} from '@/lib/bespoke-pricing';
import { useStore } from './StoreContext';

export function BespokeRingBuilder() {
  const searchParams = useSearchParams();
  const initialSku = searchParams.get('sku') ?? GEMSTONES[0].sku;

  const { formatPrice, addToBag, saveCustomDesign } = useStore();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [speciesFilter, setSpeciesFilter] = useState<string>('All');
  const [selectedStone, setSelectedStone] = useState<Gemstone>(
    () => GEMSTONES.find((g) => g.sku === initialSku) ?? GEMSTONES[0]
  );
  const [settingStyle, setSettingStyle] = useState<SettingStyleId>('Solitaire');
  const [metalType, setMetalType] = useState<MetalTypeId>('18K Yellow Gold');
  const [sideStones, setSideStones] = useState<SideStoneId>('Tapered Baguette Diamonds');
  const [ringSize, setRingSize] = useState<string>('6.0');
  const [engraving, setEngraving] = useState<string>('');
  const [quote, setQuote] = useState<CustomQuoteBreakdown>(() =>
    calculateBespokeQuote({
      stonePriceUsd: (GEMSTONES.find((g) => g.sku === initialSku) ?? GEMSTONES[0]).priceUsd,
      settingStyle: 'Solitaire',
      metalType: '18K Yellow Gold',
      sideStones: 'Tapered Baguette Diamonds',
    })
  );
  const [savingDraft, setSavingDraft] = useState(false);

  // Sync live backend bespoke calculation whenever configuration updates
  useEffect(() => {
    let active = true;
    fetch('/api/custom-quote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        centerStoneSku: selectedStone.sku,
        settingStyle,
        metalType,
        sideStones,
        ringSize,
        engraving,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (active && data?.quote) {
          setQuote(data.quote);
        }
      })
      .catch(() => {
        // Fallback already populated locally
      });
    return () => {
      active = false;
    };
  }, [selectedStone.sku, settingStyle, metalType, sideStones, ringSize, engraving]);

  const filteredStones =
    speciesFilter === 'All'
      ? GEMSTONES
      : GEMSTONES.filter((g) => g.type === speciesFilter);

  const speciesTabs = [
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
    'Diamond',
  ];

  async function handleSaveToVault() {
    setSavingDraft(true);
    try {
      await saveCustomDesign({
        centerStoneSku: selectedStone.sku,
        centerStoneTitle: selectedStone.title,
        carat: selectedStone.carat,
        settingStyle,
        metalType,
        sideStones,
        ringSize,
        engraving,
        stonePriceUsd: quote.stonePriceUsd,
        settingPriceUsd: quote.settingPriceUsd,
        totalPriceUsd: quote.totalPriceUsd,
      });
    } finally {
      setSavingDraft(false);
    }
  }

  function handleAddRingToBag() {
    addToBag({
      sku: selectedStone.sku,
      title: `${selectedStone.title} · Bespoke Ring`,
      setting: `${quote.lineSummary} · Size ${ringSize}${engraving ? ` · "${engraving}"` : ''}`,
      priceUsd: quote.totalPriceUsd,
      img: selectedStone.img,
    });
  }

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* 3-Step Horizontal Stepper Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 border border-light-outline-variant bg-light-surface-container-lowest">
        {[
          { num: 1 as const, label: '01. Center Gemstone', detail: `${selectedStone.carat} ct ${selectedStone.type}` },
          { num: 2 as const, label: '02. Setting & Precious Metal', detail: `${settingStyle} · ${metalType}` },
          { num: 3 as const, label: '03. Proportions & Quote', detail: `Size ${ringSize} · ${formatPrice(quote.totalPriceUsd)}` },
        ].map((item) => {
          const active = step === item.num;
          const completed = step > item.num;
          return (
            <button
              key={item.num}
              type="button"
              onClick={() => setStep(item.num)}
              className={`p-5 text-left border-b md:border-b-0 md:border-r last:border-r-0 border-light-outline-variant transition-colors ${
                active
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-[0.14em] opacity-85">
                  {item.label}
                </span>
                {completed && <Check className="w-4 h-4 text-light-secondary" />}
              </div>
              <p className="font-display text-xl mt-1 truncate">{item.detail}</p>
            </button>
          );
        })}
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Interactive Step Configuration Panel */}
        <div className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant p-6 sm:p-8 space-y-6">
          {step === 1 && (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-light-outline-variant">
                <div>
                  <h2 className="font-display text-3xl text-light-on-surface">
                    Choose Your Certified Center Gemstone
                  </h2>
                  <p className="text-xs text-light-on-surface-variant mt-1">
                    Each stone includes GIA, AGL, or IGI provenance and daylight 10× inspection guarantee.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
                {speciesTabs.map((sp) => (
                  <button
                    key={sp}
                    type="button"
                    onClick={() => setSpeciesFilter(sp)}
                    className={`px-3.5 py-1.5 text-xs uppercase tracking-wider border whitespace-nowrap shrink-0 transition-colors ${
                      speciesFilter === sp
                        ? 'bg-light-primary text-light-on-primary border-light-primary'
                        : 'border-light-outline-variant text-light-on-surface-variant hover:border-light-primary'
                    }`}
                  >
                    {sp}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredStones.map((stone) => {
                  const selected = stone.sku === selectedStone.sku;
                  return (
                    <button
                      key={stone.sku}
                      type="button"
                      onClick={() => {
                        setSelectedStone(stone);
                        setStep(2);
                      }}
                      className={`p-3.5 border text-left flex gap-4 transition-colors ${
                        selected
                          ? 'border-light-primary bg-light-surface-variant/60'
                          : 'border-light-outline-variant hover:border-light-primary'
                      }`}
                    >
                      <img
                        src={stone.img}
                        alt={stone.title}
                        referrerPolicy="no-referrer"
                        className="w-20 h-20 object-cover bg-dark-surface-container-lowest shrink-0"
                      />
                      <div className="min-w-0 flex-1 space-y-1">
                        <p className="text-[11px] font-mono text-light-secondary">
                          {stone.sku} · {stone.cert} · {stone.shape}
                        </p>
                        <p className="font-display text-lg text-light-on-surface leading-tight">
                          {stone.title}
                        </p>
                        <p className="font-mono text-sm font-medium text-light-primary tabular-nums">
                          {formatPrice(stone.priceUsd)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="pb-4 border-b border-light-outline-variant">
                <h2 className="font-display text-3xl text-light-on-surface">
                  Select Architectural Setting &amp; Metal
                </h2>
                <p className="text-xs text-light-on-surface-variant mt-1">
                  Hand-crafted to fit {selectedStone.dimensionsMm} with unobstructed pavilion light entry.
                </p>
              </div>

              {/* Setting Styles */}
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.14em] text-light-secondary mb-3">
                  Gallery Style
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SETTING_STYLES.map((st) => {
                    const active = settingStyle === st.id;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setSettingStyle(st.id)}
                        className={`p-4 border text-left transition-colors ${
                          active
                            ? 'border-light-primary bg-light-surface-variant/60'
                            : 'border-light-outline-variant hover:border-light-primary'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-xl text-light-on-surface">
                            {st.name}
                          </span>
                          <span className="font-mono text-xs text-light-primary tabular-nums">
                            {formatPrice(st.basePriceUsd)}
                          </span>
                        </div>
                        <p className="text-xs text-light-on-surface-variant mt-1 leading-relaxed">
                          {st.subtitle}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Metal Alloy */}
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.14em] text-light-secondary mb-3">
                  Precious Metal
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {METAL_OPTIONS.map((m) => {
                    const active = metalType === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMetalType(m.id)}
                        className={`p-3.5 border text-left transition-colors ${
                          active
                            ? 'border-light-primary bg-light-surface-variant/60'
                            : 'border-light-outline-variant hover:border-light-primary'
                        }`}
                      >
                        <div
                          className="w-6 h-6 rounded-full border border-light-outline mb-2"
                          style={{ backgroundColor: m.swatch }}
                        />
                        <p className="text-xs font-semibold text-light-on-surface">{m.label}</p>
                        <p className="text-[11px] font-mono text-light-on-surface-variant">
                          {m.surchargeUsd > 0 ? `+${formatPrice(m.surchargeUsd)}` : 'Included'}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Side Diamonds */}
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.14em] text-light-secondary mb-3">
                  Shoulder &amp; Side Diamonds (Natural F–VS1)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SIDE_STONE_OPTIONS.map((sd) => {
                    const active = sideStones === sd.id;
                    return (
                      <button
                        key={sd.id}
                        type="button"
                        onClick={() => setSideStones(sd.id)}
                        className={`p-3.5 border text-left flex items-center justify-between gap-2 transition-colors ${
                          active
                            ? 'border-light-primary bg-light-surface-variant/60'
                            : 'border-light-outline-variant hover:border-light-primary'
                        }`}
                      >
                        <div>
                          <p className="text-xs font-semibold text-light-on-surface">{sd.label}</p>
                          <p className="text-[11px] text-light-on-surface-variant">
                            {sd.caratWeight > 0 ? `${sd.caratWeight} ctw Accent Diamonds` : 'Clean polished shoulders'}
                          </p>
                        </div>
                        <span className="font-mono text-xs text-light-primary tabular-nums shrink-0">
                          {sd.surchargeUsd > 0 ? `+${formatPrice(sd.surchargeUsd)}` : 'Standard'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-6 py-3 bg-light-primary text-light-on-primary text-xs font-semibold uppercase tracking-[0.14em] hover:bg-light-primary-container transition-colors"
                >
                  Continue to Sizing &amp; Quote →
                </button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div className="pb-4 border-b border-light-outline-variant">
                <h2 className="font-display text-3xl text-light-on-surface">
                  Ring Sizing, Engraving &amp; Final Review
                </h2>
                <p className="text-xs text-light-on-surface-variant mt-1">
                  All bespoke rings receive photorealistic CAD proportions within {quote.cadRenderHours} hours prior to wax casting.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs font-mono uppercase tracking-[0.14em] text-light-secondary block mb-2">
                    US Ring Size
                  </label>
                  <select
                    value={ringSize}
                    onChange={(e) => setRingSize(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-light-surface border border-light-outline-variant text-sm font-mono focus:outline-none focus:border-light-primary"
                  >
                    {RING_SIZES.map((sz) => (
                      <option key={sz} value={sz}>
                        US {sz}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-mono uppercase tracking-[0.14em] text-light-secondary block mb-2">
                    Inner Band Engraving (Optional · Max 24 chars)
                  </label>
                  <input
                    type="text"
                    maxLength={24}
                    value={engraving}
                    onChange={(e) => setEngraving(e.target.value)}
                    placeholder="e.g., 12.15.26 · Forever"
                    className="w-full px-3.5 py-2.5 bg-light-surface border border-light-outline-variant text-sm focus:outline-none focus:border-light-primary"
                  />
                </div>
              </div>

              <div className="p-5 bg-light-surface-container-low border border-light-outline-variant space-y-2 text-xs">
                <div className="flex items-center gap-2 font-semibold text-light-on-surface">
                  <ShieldCheck className="w-4 h-4 text-light-primary" />
                  Complimentary Lifetime Atelier Coverage
                </div>
                <p className="text-light-on-surface-variant leading-relaxed">
                  Includes complimentary prong tightening, ultrasonic inspection, rhodium/gold hand-polishing, and one size adjustment within 12 months.
                </p>
              </div>
            </>
          )}
        </div>

        {/* Right Sticky Bespoke Quote Summary Module */}
        <div className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant p-6 space-y-5 lg:sticky lg:top-24">
          <div className="aspect-[4/3] relative bg-dark-surface-container-lowest overflow-hidden">
            <img
              src={selectedStone.img}
              alt={selectedStone.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-3 left-3 bg-dark-surface-container-lowest/90 text-dark-on-surface px-3 py-1.5 text-[11px] font-mono">
              {selectedStone.sku} · {selectedStone.cert}
            </div>
          </div>

          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-light-secondary flex items-center gap-1.5 mb-1">
              <Layers className="w-3.5 h-3.5" /> Bespoke Specification
            </p>
            <h3 className="font-display text-2xl text-light-on-surface leading-tight">
              {selectedStone.title}
            </h3>
            <p className="text-xs text-light-on-surface-variant mt-1">
              {quote.lineSummary} · US {ringSize}
            </p>
          </div>

          <div className="space-y-2.5 py-4 border-y border-light-outline-variant text-xs">
            <div className="flex justify-between">
              <span className="text-light-on-surface-variant">Center Gemstone</span>
              <span className="font-mono tabular-nums">{formatPrice(quote.stonePriceUsd)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-light-on-surface-variant">Bespoke Mount &amp; Metal</span>
              <span className="font-mono tabular-nums">
                {formatPrice(quote.baseSettingUsd + quote.metalSurchargeUsd)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-light-on-surface-variant">Side Diamonds ({sideStones})</span>
              <span className="font-mono tabular-nums">{formatPrice(quote.sideStonesUsd)}</span>
            </div>
            <div className="flex justify-between pt-2.5 border-t border-light-outline-variant text-sm font-semibold text-light-on-surface">
              <span>Estimated Total</span>
              <span className="font-mono text-lg text-light-primary tabular-nums">
                {formatPrice(quote.totalPriceUsd)}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-light-on-surface-variant">
            <span className="inline-flex items-center gap-1">
              <Gem className="w-3.5 h-3.5 text-light-secondary" />
              Est. Crafting: {quote.craftingWeeks} Weeks
            </span>
            <span className="inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-light-secondary" />
              CAD Included
            </span>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={handleAddRingToBag}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 bg-light-primary text-light-on-primary text-xs font-semibold tracking-[0.14em] uppercase hover:bg-light-primary-container transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Add Custom Ring to Bag
            </button>

            <button
              type="button"
              disabled={savingDraft}
              onClick={handleSaveToVault}
              className="w-full inline-flex items-center justify-center gap-2 py-3 border border-light-primary text-light-primary text-xs font-semibold tracking-[0.12em] uppercase hover:bg-light-surface-container-low transition-colors disabled:opacity-50"
            >
              <BookmarkPlus className="w-4 h-4" />
              {savingDraft ? 'Saving to Cloud Vault...' : 'Save Design to Vault'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
