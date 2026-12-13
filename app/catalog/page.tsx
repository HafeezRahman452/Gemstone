'use client';

import React, { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ChevronRight,
  Circle,
  Droplet,
  Gem,
  Grid2x2,
  Heart,
  Hexagon,
  List,
  RotateCcw,
  Ruler,
  Scale,
  Search,
  Sparkles,
  Square,
  Truck,
  Video,
  X,
} from 'lucide-react';
import { useStore } from '@/components/StoreContext';
import { GEMSTONES, type GemShape, type GemType, type LabCert } from '@/lib/gemstones';

const GEM_SWATCHES: {
  key: GemType;
  label: string;
  swatchClass: string;
}[] = [
  { key: 'Sapphire', label: 'Sapphire', swatchClass: 'from-blue-600 to-indigo-900' },
  { key: 'Ruby', label: 'Ruby', swatchClass: 'from-red-500 to-rose-900' },
  { key: 'Emerald', label: 'Emerald', swatchClass: 'from-emerald-500 to-emerald-950' },
  { key: 'Paraiba', label: 'Paraiba', swatchClass: 'from-cyan-300 to-teal-600' },
  { key: 'Padparadscha', label: 'Lotus', swatchClass: 'from-pink-300 to-amber-500' },
  { key: 'Tanzanite', label: 'Tanzanite', swatchClass: 'from-indigo-400 to-violet-900' },
  { key: 'Aquamarine', label: 'Aquamarine', swatchClass: 'from-sky-200 to-cyan-500' },
  { key: 'Peridot', label: 'Peridot', swatchClass: 'from-lime-400 to-emerald-700' },
  { key: 'Diamond', label: 'Diamond', swatchClass: 'from-slate-100 to-slate-400' },
];

const SHAPE_OPTIONS: {
  key: GemShape;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { key: 'Oval', label: 'Oval', Icon: Sparkles },
  { key: 'Round', label: 'Round', Icon: Circle },
  { key: 'Cushion', label: 'Cushion', Icon: Square },
  { key: 'Emerald', label: 'Emerald', Icon: Hexagon },
  { key: 'Pear', label: 'Pear', Icon: Droplet },
  { key: 'Radiant', label: 'Radiant', Icon: Square },
];

function CatalogContent() {
  const searchParams = useSearchParams();
  const { formatPrice, setInspectedStone, toggleWishlist, isWishlisted } = useStore();

  const [selectedGem, setSelectedGem] = useState<string | null>(() => searchParams.get('type'));
  const [selectedShape, setSelectedShape] = useState<string | null>(() => searchParams.get('shape'));
  const [selectedCerts, setSelectedCerts] = useState<LabCert[]>(() => {
    const c = searchParams.get('cert') as LabCert | null;
    return c && ['GIA', 'AGL', 'IGI'].includes(c) ? [c] : [];
  });
  const [caratMin, setCaratMin] = useState('0.07');
  const [caratMax, setCaratMax] = useState('33.10');
  const [priceMin, setPriceMin] = useState('150');
  const [priceMax, setPriceMax] = useState('25750');
  const [lengthMin, setLengthMin] = useState('2.90');
  const [lengthMax, setLengthMax] = useState('31.45');
  const [queryText, setQueryText] = useState(() => searchParams.get('q') || '');

  const [priorityIgi, setPriorityIgi] = useState(false);
  const [priorityUnheated, setPriorityUnheated] = useState(false);
  const [priorityVideo, setPriorityVideo] = useState(false);
  const [quickShipOnly, setQuickShipOnly] = useState(false);

  const [viewMode, setViewMode] = useState<'visual' | 'list'>('visual');
  const [activeTab, setActiveTab] = useState<'all' | 'compare'>(() =>
    searchParams.get('tab') === 'compare' ? 'compare' : 'all'
  );
  const [sortBy, setSortBy] = useState('recommended');
  const [showCaratGuide, setShowCaratGuide] = useState(false);

  const [comparedSkus, setComparedSkus] = useState<string[]>(['AUR-GP85592', 'AUR-SA21297']);
  const [page, setPage] = useState(1);

  const paramsKey = searchParams.toString();
  const [prevParamsKey, setPrevParamsKey] = useState(paramsKey);
  if (prevParamsKey !== paramsKey) {
    setPrevParamsKey(paramsKey);
    const t = searchParams.get('type');
    const s = searchParams.get('shape');
    const c = searchParams.get('cert') as LabCert | null;
    const q = searchParams.get('q');
    const tab = searchParams.get('tab');

    if (t !== null) setSelectedGem(t);
    if (s !== null) setSelectedShape(s);
    if (c && ['GIA', 'AGL', 'IGI'].includes(c)) setSelectedCerts([c]);
    if (q !== null) setQueryText(q);
    if (tab === 'compare') setActiveTab('compare');
  }

  const toggleCert = (cert: LabCert) => {
    setSelectedCerts((prev) =>
      prev.includes(cert) ? prev.filter((item) => item !== cert) : [...prev, cert]
    );
  };

  const toggleCompare = (sku: string) => {
    setComparedSkus((prev) =>
      prev.includes(sku) ? prev.filter((x) => x !== sku) : [...prev, sku]
    );
  };

  const resetAll = () => {
    setSelectedGem(null);
    setSelectedShape(null);
    setSelectedCerts([]);
    setCaratMin('0.07');
    setCaratMax('33.10');
    setPriceMin('150');
    setPriceMax('25750');
    setLengthMin('2.90');
    setLengthMax('31.45');
    setQueryText('');
    setPriorityIgi(false);
    setPriorityUnheated(false);
    setPriorityVideo(false);
    setQuickShipOnly(false);
    setSortBy('recommended');
    setActiveTab('all');
    setPage(1);
  };

  const filteredStones = useMemo(() => {
    const cMin = parseFloat(caratMin) || 0;
    const cMax = parseFloat(caratMax) || 999;
    const pMin = parseFloat(priceMin) || 0;
    const pMax = parseFloat(priceMax) || 999999;
    const lMin = parseFloat(lengthMin) || 0;
    const lMax = parseFloat(lengthMax) || 999;
    const q = queryText.trim().toLowerCase();

    const matched = GEMSTONES.filter((stone) => {
      if (selectedGem && stone.type.toLowerCase() !== selectedGem.toLowerCase()) return false;
      if (selectedShape && stone.shape.toLowerCase() !== selectedShape.toLowerCase()) return false;
      if (stone.carat < cMin || stone.carat > cMax) return false;
      if (stone.price < pMin || stone.price > pMax) return false;
      if (stone.length < lMin || stone.length > lMax) return false;
      if (selectedCerts.length > 0 && !selectedCerts.includes(stone.cert)) return false;
      if (priorityIgi && stone.cert !== 'IGI') return false;
      if (priorityUnheated && !stone.unheated) return false;
      if (priorityVideo && !stone.video) return false;
      if (quickShipOnly && !stone.quickShip) return false;
      if (activeTab === 'compare' && !comparedSkus.includes(stone.sku)) return false;
      if (
        q &&
        !stone.title.toLowerCase().includes(q) &&
        !stone.origin.toLowerCase().includes(q) &&
        !stone.type.toLowerCase().includes(q) &&
        !stone.sku.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...matched];
    sorted.sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'carat-desc') return b.carat - a.carat;
      if (sortBy === 'carat-asc') return a.carat - b.carat;
      if (sortBy === 'alpha') return a.type.localeCompare(b.type);
      if (sortBy === 'newest') return b.order - a.order;
      return a.order - b.order;
    });
    return sorted;
  }, [
    selectedGem,
    selectedShape,
    caratMin,
    caratMax,
    priceMin,
    priceMax,
    lengthMin,
    lengthMax,
    selectedCerts,
    priorityIgi,
    priorityUnheated,
    priorityVideo,
    quickShipOnly,
    activeTab,
    comparedSkus,
    queryText,
    sortBy,
  ]);

  const activeChips: { label: string; onClear: () => void }[] = [];
  if (selectedGem) activeChips.push({ label: `Gem: ${selectedGem}`, onClear: () => setSelectedGem(null) });
  if (selectedShape)
    activeChips.push({ label: `Shape: ${selectedShape}`, onClear: () => setSelectedShape(null) });
  selectedCerts.forEach((c) =>
    activeChips.push({
      label: `Lab: ${c}`,
      onClear: () => setSelectedCerts((prev) => prev.filter((x) => x !== c)),
    })
  );
  if (priorityIgi) activeChips.push({ label: 'IGI Certified', onClear: () => setPriorityIgi(false) });
  if (priorityUnheated)
    activeChips.push({ label: 'Unheated', onClear: () => setPriorityUnheated(false) });
  if (priorityVideo)
    activeChips.push({ label: 'With 360° Video', onClear: () => setPriorityVideo(false) });
  if (quickShipOnly)
    activeChips.push({ label: 'Quick Ship Ready', onClear: () => setQuickShipOnly(false) });
  if (queryText.trim())
    activeChips.push({ label: `Search: "${queryText}"`, onClear: () => setQueryText('') });

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-page-margin pt-gutter-lg pb-section">
      {/* Breadcrumb & Page Header */}
      <div className="mb-gutter-lg">
        <nav aria-label="Breadcrumb" className="font-body text-label-sm text-light-on-surface-variant mb-gutter-sm flex items-center gap-1.5">
          <Link href="/" className="hover:text-light-primary">
            Home
          </Link>
          <span>/</span>
          <span>Gemstones</span>
          <span>/</span>
          <span className="text-light-on-surface font-medium">Loose Gemstones</span>
        </nav>

        <div className="flex flex-wrap items-end justify-between gap-gutter-md">
          <div>
            <h1 className="font-display text-display-md text-light-on-surface">
              Shop All Loose Gemstones
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant mt-gutter-xs">
              Compare GIA, IGI, and AGL certified natural loose stones by saturation, cut proportion, and provenance.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowCaratGuide((v) => !v)}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-body text-label-md text-light-primary hover:border-light-primary transition-colors cursor-pointer"
          >
            <Ruler className="w-4 h-4 text-light-secondary" />
            <span>Understanding Carat &amp; Size</span>
          </button>
        </div>

        {/* Collapsible Carat & Size Reference */}
        {showCaratGuide && (
          <div className="mt-gutter-md bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-lg">
            <div>
              <span className="font-body text-label-sm text-light-secondary uppercase tracking-widest">
                Gemological Size Reference
              </span>
              <h2 className="font-display text-title-lg font-medium text-light-on-surface mt-1">
                Carat Weight vs. Millimeter Length
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl mt-1">
                Two stones of identical carat weight can appear different sizes depending on cut depth and specific gravity. Filter by both carat (0.07–33.10 ct) and length (2.90–31.45 mm) to match your exact setting proportions.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowCaratGuide(false)}
              className="px-gutter-md py-gutter-xs border border-light-outline-variant rounded-sm font-body text-label-sm uppercase text-light-on-surface"
            >
              Dismiss
            </button>
          </div>
        )}
      </div>

      {/* Main 12-Col Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left Filter Sidebar (3 cols) */}
        <aside className="lg:col-span-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-lg lg:sticky lg:top-28">
          <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant">
            <h2 className="font-display text-title-lg font-medium text-light-on-surface">
              Refine your search
            </h2>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1 font-body text-label-sm uppercase tracking-wider text-light-secondary hover:text-light-primary cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          {/* Search box */}
          <div className="relative">
            <Search className="w-4 h-4 text-light-outline absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              placeholder="Origin, SKU, or stone..."
              aria-label="Filter by text"
              className="w-full pl-9 pr-3 py-2 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
            />
          </div>

          {/* Gemstone Type Swatches */}
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-body text-label-sm uppercase tracking-wider text-light-on-surface-variant font-semibold">
              Gemstone
            </span>
            <div className="grid grid-cols-3 gap-gutter-xs">
              {GEM_SWATCHES.map((g) => {
                const active = selectedGem?.toLowerCase() === g.key.toLowerCase();
                return (
                  <button
                    key={g.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedGem((prev) => (prev === g.key ? null : g.key))}
                    className={`flex flex-col items-center gap-1.5 py-2 px-1 rounded-sm border transition-colors cursor-pointer ${
                      active
                        ? 'border-light-primary bg-light-surface-variant text-light-primary font-semibold'
                        : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary text-light-on-surface'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full bg-gradient-to-br ${g.swatchClass} border border-black/15 shadow-xs`}
                    />
                    <span className="font-body text-[11px] truncate max-w-full">{g.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Shape Selector */}
          <div className="flex flex-col gap-gutter-sm border-t border-light-outline-variant pt-gutter-md">
            <span className="font-body text-label-sm uppercase tracking-wider text-light-on-surface-variant font-semibold">
              Shape
            </span>
            <div className="grid grid-cols-3 gap-gutter-xs">
              {SHAPE_OPTIONS.map(({ key, label, Icon }) => {
                const active = selectedShape?.toLowerCase() === key.toLowerCase();
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedShape((prev) => (prev === key ? null : key))}
                    className={`flex flex-col items-center gap-1 py-2 px-1 rounded-sm border transition-colors cursor-pointer ${
                      active
                        ? 'border-light-primary bg-light-surface-variant text-light-primary font-semibold'
                        : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary text-light-on-surface'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-light-secondary" />
                    <span className="font-body text-[11px]">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Carat Range */}
          <div className="flex flex-col gap-gutter-sm border-t border-light-outline-variant pt-gutter-md">
            <span className="font-body text-label-sm uppercase tracking-wider text-light-on-surface-variant font-semibold">
              Carat Weight
            </span>
            <div className="grid grid-cols-2 gap-gutter-xs">
              <input
                type="number"
                step="0.05"
                value={caratMin}
                onChange={(e) => setCaratMin(e.target.value)}
                aria-label="Minimum Carat"
                className="w-full px-2.5 py-1.5 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-mono text-mono-sm tabular-nums"
              />
              <input
                type="number"
                step="0.05"
                value={caratMax}
                onChange={(e) => setCaratMax(e.target.value)}
                aria-label="Maximum Carat"
                className="w-full px-2.5 py-1.5 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-mono text-mono-sm tabular-nums"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: 'Under 2 ct', min: '0.07', max: '1.99' },
                { label: '2 – 5 ct', min: '2.00', max: '5.00' },
                { label: '5+ ct', min: '5.01', max: '33.10' },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setCaratMin(p.min);
                    setCaratMax(p.max);
                  }}
                  className="px-2 py-1 rounded-sm border border-light-outline-variant bg-light-surface-container-low font-body text-[11px] hover:border-light-primary cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="flex flex-col gap-gutter-sm border-t border-light-outline-variant pt-gutter-md">
            <span className="font-body text-label-sm uppercase tracking-wider text-light-on-surface-variant font-semibold">
              Price Range (USD Base)
            </span>
            <div className="grid grid-cols-2 gap-gutter-xs">
              <input
                type="number"
                step="50"
                value={priceMin}
                onChange={(e) => setPriceMin(e.target.value)}
                aria-label="Minimum Price"
                className="w-full px-2.5 py-1.5 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-mono text-mono-sm tabular-nums"
              />
              <input
                type="number"
                step="50"
                value={priceMax}
                onChange={(e) => setPriceMax(e.target.value)}
                aria-label="Maximum Price"
                className="w-full px-2.5 py-1.5 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-mono text-mono-sm tabular-nums"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: 'Under $2,000', min: '150', max: '2000' },
                { label: '$2k – $5k', min: '2000', max: '5000' },
                { label: '$5k – $10k', min: '5000', max: '10000' },
                { label: 'Over $10,000', min: '10000', max: '25750' },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setPriceMin(p.min);
                    setPriceMax(p.max);
                  }}
                  className="px-2 py-1 rounded-sm border border-light-outline-variant bg-light-surface-container-low font-body text-[11px] hover:border-light-primary cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Length mm */}
          <div className="flex flex-col gap-gutter-sm border-t border-light-outline-variant pt-gutter-md">
            <span className="font-body text-label-sm uppercase tracking-wider text-light-on-surface-variant font-semibold">
              Length (mm)
            </span>
            <div className="grid grid-cols-2 gap-gutter-xs">
              <input
                type="number"
                step="0.1"
                value={lengthMin}
                onChange={(e) => setLengthMin(e.target.value)}
                aria-label="Minimum Length mm"
                className="w-full px-2.5 py-1.5 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-mono text-mono-sm tabular-nums"
              />
              <input
                type="number"
                step="0.1"
                value={lengthMax}
                onChange={(e) => setLengthMax(e.target.value)}
                aria-label="Maximum Length mm"
                className="w-full px-2.5 py-1.5 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-mono text-mono-sm tabular-nums"
              />
            </div>
          </div>

          {/* Lab Certification */}
          <div className="flex flex-col gap-gutter-xs border-t border-light-outline-variant pt-gutter-md">
            <span className="font-body text-label-sm uppercase tracking-wider text-light-on-surface-variant font-semibold mb-1">
              Lab Certification
            </span>
            {(['GIA', 'AGL', 'IGI'] as LabCert[]).map((cert) => (
              <label key={cert} className="flex items-center gap-2 font-body text-body-md text-light-on-surface cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedCerts.includes(cert)}
                  onChange={() => toggleCert(cert)}
                  className="rounded-xs border-light-outline-variant text-light-primary focus:ring-light-primary"
                />
                <span>{cert} Report</span>
              </label>
            ))}
          </div>
        </aside>

        {/* Right Catalog Content (9 cols) */}
        <div className="lg:col-span-9 flex flex-col gap-gutter-md">
          {/* Top Controls Toolbar */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <div className="inline-flex rounded-sm border border-light-outline-variant overflow-hidden">
                <button
                  type="button"
                  onClick={() => setViewMode('visual')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-body text-label-sm uppercase cursor-pointer ${
                    viewMode === 'visual'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  <Grid2x2 className="w-4 h-4" />
                  <span>Visual</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-body text-label-sm uppercase cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  <List className="w-4 h-4" />
                  <span>List</span>
                </button>
              </div>

              <label className="inline-flex items-center gap-2 font-body text-label-md text-light-on-surface cursor-pointer">
                <input
                  type="checkbox"
                  checked={quickShipOnly}
                  onChange={(e) => setQuickShipOnly(e.target.checked)}
                  className="rounded-xs border-light-outline-variant text-light-primary"
                />
                <Truck className="w-4 h-4 text-light-secondary" />
                <span>Quick Ship</span>
              </label>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-body text-label-sm uppercase text-light-on-surface-variant">
                Sort By
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort gemstones"
                className="px-3 py-1.5 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              >
                <option value="recommended">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="carat-desc">Carat: Largest First</option>
                <option value="carat-asc">Carat: Smallest First</option>
                <option value="alpha">Gemstone: A–Z</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </div>
          </div>

          {/* All / Compare Tabs + Priority Pills */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-sm">
            <div className="flex items-center gap-gutter-md">
              <button
                type="button"
                onClick={() => setActiveTab('all')}
                className={`pb-2 border-b-2 font-body text-label-lg cursor-pointer ${
                  activeTab === 'all'
                    ? 'border-light-primary text-light-primary font-semibold'
                    : 'border-transparent text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                All Gemstones ({filteredStones.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('compare')}
                className={`inline-flex items-center gap-1.5 pb-2 border-b-2 font-body text-label-lg cursor-pointer ${
                  activeTab === 'compare'
                    ? 'border-light-primary text-light-primary font-semibold'
                    : 'border-transparent text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                <Scale className="w-4 h-4" />
                <span>Compare ({comparedSkus.length})</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-body text-label-sm uppercase text-light-on-surface-variant">
                Priority:
              </span>
              {[
                { label: 'IGI Certified', active: priorityIgi, toggle: () => setPriorityIgi((v) => !v) },
                { label: 'Unheated', active: priorityUnheated, toggle: () => setPriorityUnheated((v) => !v) },
                { label: 'With Video', active: priorityVideo, toggle: () => setPriorityVideo((v) => !v) },
              ].map((pill) => (
                <button
                  key={pill.label}
                  type="button"
                  aria-pressed={pill.active}
                  onClick={pill.toggle}
                  className={`px-3 py-1 rounded-full font-body text-label-sm transition-colors cursor-pointer ${
                    pill.active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>

          {/* Active Chips */}
          {activeChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {activeChips.map((ch) => (
                <button
                  key={ch.label}
                  type="button"
                  onClick={ch.onClear}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface-variant text-light-primary font-body text-label-sm hover:bg-light-secondary-container/40 cursor-pointer"
                >
                  <span>{ch.label}</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              ))}
              <button
                type="button"
                onClick={resetAll}
                className="font-body text-label-sm text-light-secondary underline underline-offset-4 ml-2 cursor-pointer"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Results */}
          {filteredStones.length === 0 ? (
            <div className="text-center py-section bg-light-surface-container-lowest border border-light-outline-variant rounded-sm">
              <Gem className="w-10 h-10 text-light-outline mx-auto mb-3" />
              <p className="font-display text-headline-md text-light-on-surface">
                No stones matched your exact filter combination
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                Try clearing a shape or price ceiling, or request a private parcel hunt from our vault desk.
              </p>
              <button
                type="button"
                onClick={resetAll}
                className="mt-gutter-md px-gutter-lg py-gutter-sm bg-light-primary text-light-on-primary rounded-sm font-body text-label-md uppercase tracking-wider cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : viewMode === 'visual' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-lg">
              {filteredStones.map((stone) => {
                const wishlisted = isWishlisted(stone.sku);
                const compared = comparedSkus.includes(stone.sku);
                return (
                  <article
                    key={stone.sku}
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col justify-between transition-colors hover:border-light-secondary"
                  >
                    <div
                      onClick={() => setInspectedStone(stone)}
                      className="relative h-60 overflow-hidden bg-light-surface-container-low cursor-pointer group"
                    >
                      <img
                        src={stone.img}
                        alt={stone.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span
                        className={`absolute top-gutter-sm left-gutter-sm px-2.5 py-0.5 rounded-sm font-body text-label-sm uppercase tracking-wider ${
                          stone.badgeVariant === 'dark'
                            ? 'bg-light-inverse-surface text-light-inverse-on-surface'
                            : stone.badgeVariant === 'primary'
                            ? 'bg-light-primary text-light-on-primary'
                            : 'bg-light-secondary text-light-on-secondary'
                        }`}
                      >
                        {stone.badgeLabel}
                      </span>

                      <div className="absolute top-gutter-sm right-gutter-sm flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleCompare(stone.sku);
                          }}
                          aria-label={`Compare ${stone.title}`}
                          title="Add to Compare"
                          className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                            compared
                              ? 'bg-light-primary text-light-on-primary'
                              : 'bg-light-surface-container-lowest/90 text-light-on-surface hover:text-light-primary'
                          }`}
                        >
                          <Scale className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleWishlist(stone.sku);
                          }}
                          aria-label={`Save ${stone.title} to wishlist`}
                          className="w-8 h-8 rounded-full bg-light-surface-container-lowest/90 flex items-center justify-center text-light-on-surface hover:text-light-secondary cursor-pointer"
                        >
                          <Heart className={`w-3.5 h-3.5 ${wishlisted ? 'fill-current text-light-secondary' : ''}`} />
                        </button>
                      </div>

                      {stone.video && (
                        <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-black/65 text-white font-body text-[11px]">
                          <Video className="w-3 h-3" />
                          <span>Gallery</span>
                        </span>
                      )}
                    </div>

                    <div className="p-gutter-md flex flex-col gap-gutter-sm flex-1 justify-between">
                      <div>
                        <span className="font-body text-label-sm text-light-secondary uppercase tracking-wider">
                          {stone.certBadgeText}
                        </span>
                        <h3 className="font-body text-title-md text-light-on-surface mt-0.5">
                          {stone.title}
                        </h3>
                        <p className="font-body text-label-md text-light-on-surface-variant mt-1">
                          {stone.carat.toFixed(2)} ct · {stone.shape} · {stone.dimensions}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant">
                        <div>
                          <span className="font-mono text-title-md font-medium text-light-primary tabular-nums block">
                            {formatPrice(stone.price)}
                          </span>
                          <span className="font-mono text-[11px] text-light-outline">{stone.sku}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setInspectedStone(stone)}
                          className="px-3.5 py-1.5 bg-light-primary text-light-on-primary rounded-sm font-body text-label-sm uppercase tracking-wider hover:bg-light-secondary transition-colors cursor-pointer"
                        >
                          Inspect Stone
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="overflow-x-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-light-outline-variant bg-light-surface-container-low font-body text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                    <th className="p-3">Gemstone</th>
                    <th className="p-3">Cut &amp; Color</th>
                    <th className="p-3">Carat / mm</th>
                    <th className="p-3">Origin</th>
                    <th className="p-3">Lab</th>
                    <th className="p-3">Price</th>
                    <th className="p-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
                  {filteredStones.map((stone) => (
                    <tr key={stone.sku} className="hover:bg-light-surface-container-low/60">
                      <td className="p-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={stone.img}
                            alt={stone.title}
                            referrerPolicy="no-referrer"
                            className="w-12 h-12 rounded-sm object-cover shrink-0"
                          />
                          <div>
                            <p className="font-medium text-light-on-surface">{stone.title}</p>
                            <span className="font-mono text-mono-sm text-light-outline">{stone.sku}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-3 text-light-on-surface-variant">
                        {stone.shape} · {stone.colorGrade}
                      </td>
                      <td className="p-3 tabular-nums">
                        {stone.carat.toFixed(2)} ct <span className="block text-label-sm text-light-on-surface-variant">{stone.dimensions}</span>
                      </td>
                      <td className="p-3 text-light-on-surface-variant">{stone.origin}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded-sm bg-light-surface-variant text-light-primary font-body text-label-sm font-semibold">
                          {stone.cert}
                        </span>
                      </td>
                      <td className="p-3 font-mono font-medium text-light-primary tabular-nums">
                        {formatPrice(stone.price)}
                      </td>
                      <td className="p-3 text-right">
                        <button
                          type="button"
                          onClick={() => setInspectedStone(stone)}
                          className="px-3 py-1.5 bg-light-primary text-light-on-primary rounded-sm font-body text-label-sm uppercase tracking-wider hover:bg-light-secondary cursor-pointer"
                        >
                          Inspect
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination Bar */}
          {filteredStones.length > 0 && (
            <div className="pt-gutter-lg flex items-center justify-center gap-gutter-xs">
              {[1, 2, 3].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPage(p)}
                  className={`w-9 h-9 rounded-sm font-body text-label-md tabular-nums border transition-colors cursor-pointer ${
                    page === p
                      ? 'bg-light-primary text-light-on-primary border-light-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  {p}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPage((p) => (p < 3 ? p + 1 : 1))}
                className="inline-flex items-center gap-1 px-3 h-9 rounded-sm font-body text-label-md border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-page-margin py-section font-display text-headline-md text-light-on-surface-variant">
          Loading Certified Loose Gemstone Vault...
        </div>
      }
    >
      <CatalogContent />
    </Suspense>
  );
}
