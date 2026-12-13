'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Check,
  Heart,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  Video,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GEMSTONES, type Gemstone } from '@/lib/gemstones';
import { IMAGES } from '@/lib/images';
import { useStore } from './StoreContext';

const SETTING_OPTIONS = [
  { id: 'Loose Gemstone Only', addUsd: 0 },
  { id: 'Platinum 950 Solitaire (+ $1,450)', addUsd: 1450 },
  { id: '18K Yellow Gold Cathedral (+ $1,250)', addUsd: 1250 },
  { id: '18K White Gold French-Cut Halo (+ $2,350)', addUsd: 2350 },
];

export function ModalsAndDrawers() {
  const {
    formatPrice,
    cart,
    cartSubtotalUsd,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    wishlist,
    toggleWishlist,
    isWishlisted,
    inspectedStone,
    setInspectedStone,
    activeJournalGuide,
    setActiveJournalGuide,
    isCartOpen,
    setIsCartOpen,
    isWishlistOpen,
    setIsWishlistOpen,
    isSearchOpen,
    setIsSearchOpen,
    isAccountOpen,
    setIsAccountOpen,
    isVideoTourOpen,
    setIsVideoTourOpen,
  } = useStore();

  const [selectedSettingIdx, setSelectedSettingIdx] = useState(0);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [accountTab, setAccountTab] = useState<'concierge' | 'parcel'>('concierge');
  const [parcelRequestSent, setParcelRequestSent] = useState(false);

  const wishlistStones = useMemo(
    () => GEMSTONES.filter((g) => wishlist.includes(g.sku)),
    [wishlist]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return GEMSTONES.slice(0, 6);
    return GEMSTONES.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.type.toLowerCase().includes(q) ||
        g.shape.toLowerCase().includes(q) ||
        g.origin.toLowerCase().includes(q) ||
        g.sku.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleAddInspected = (stone: Gemstone) => {
    const opt = SETTING_OPTIONS[selectedSettingIdx] || SETTING_OPTIONS[0];
    addToCart({
      id: `${stone.sku}-${opt.id}`,
      sku: stone.sku,
      title: stone.title,
      meta: `${stone.carat.toFixed(2)} ct · ${stone.shape} · ${stone.cert}`,
      priceUsd: stone.price + opt.addUsd,
      img: stone.img,
      setting: opt.id,
    });
    setInspectedStone(null);
    setSelectedSettingIdx(0);
  };

  return (
    <>
      {/* 1. Inspect Stone Modal */}
      <AnimatePresence>
        {inspectedStone && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInspectedStone(null)}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12"
            >
              <div className="md:col-span-6 bg-dark-surface-container-lowest p-6 flex flex-col justify-between relative min-h-[340px]">
                <div className="flex items-center justify-between z-10">
                  <span className="px-2.5 py-1 rounded-sm bg-light-secondary text-light-on-secondary font-body text-label-sm uppercase tracking-wider">
                    {inspectedStone.cert} Dossier
                  </span>
                  <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                    {inspectedStone.sku}
                  </span>
                </div>
                <div className="my-auto py-6 flex items-center justify-center">
                  <img
                    src={inspectedStone.img}
                    alt={inspectedStone.title}
                    referrerPolicy="no-referrer"
                    className="max-h-72 w-full object-contain rounded-sm"
                  />
                </div>
                <div className="flex items-center justify-between text-dark-on-surface-variant font-body text-label-sm border-t border-dark-outline-variant pt-3">
                  <span>{inspectedStone.dimensions}</span>
                  <span>Origin: {inspectedStone.origin}</span>
                </div>
              </div>

              <div className="md:col-span-6 p-6 lg:p-8 flex flex-col gap-gutter-md">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-body text-label-sm text-light-secondary uppercase tracking-widest">
                      {inspectedStone.certBadgeText}
                    </span>
                    <h2 className="font-display text-headline-md text-light-on-surface mt-1">
                      {inspectedStone.title}
                    </h2>
                  </div>
                  <button
                    type="button"
                    aria-label="Close modal"
                    onClick={() => setInspectedStone(null)}
                    className="p-2 rounded-full hover:bg-light-surface-container text-light-on-surface-variant"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <p className="font-body text-body-md text-light-on-surface-variant">
                  {inspectedStone.description}
                </p>

                <div className="grid grid-cols-2 gap-2 bg-light-surface-container-low p-3 rounded-sm border border-light-outline-variant/60 font-body text-label-md">
                  <div>
                    <span className="text-light-on-surface-variant block text-label-sm">Color Grade</span>
                    <span className="font-medium text-light-on-surface">{inspectedStone.colorGrade}</span>
                  </div>
                  <div>
                    <span className="text-light-on-surface-variant block text-label-sm">Clarity</span>
                    <span className="font-medium text-light-on-surface">{inspectedStone.clarityGrade}</span>
                  </div>
                  <div>
                    <span className="text-light-on-surface-variant block text-label-sm">Treatment</span>
                    <span className="font-medium text-light-on-surface">{inspectedStone.treatment}</span>
                  </div>
                  <div>
                    <span className="text-light-on-surface-variant block text-label-sm">Dimensions</span>
                    <span className="font-medium text-light-on-surface tabular-nums">{inspectedStone.dimensions}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-body text-label-sm uppercase tracking-wider text-light-on-surface">
                    Select Mounting Option
                  </label>
                  <select
                    value={selectedSettingIdx}
                    onChange={(e) => setSelectedSettingIdx(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  >
                    {SETTING_OPTIONS.map((opt, idx) => (
                      <option key={opt.id} value={idx}>
                        {opt.id}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-auto pt-3 border-t border-light-outline-variant flex items-center justify-between gap-4">
                  <div>
                    <span className="font-body text-label-sm text-light-on-surface-variant block">
                      Total Price
                    </span>
                    <span className="font-mono text-title-lg font-medium text-light-primary tabular-nums">
                      {formatPrice(inspectedStone.price + SETTING_OPTIONS[selectedSettingIdx].addUsd)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Toggle wishlist"
                      onClick={() => toggleWishlist(inspectedStone.sku)}
                      className={`p-2.5 rounded-sm border transition-colors ${
                        isWishlisted(inspectedStone.sku)
                          ? 'border-light-secondary bg-light-secondary-container/30 text-light-secondary'
                          : 'border-light-outline-variant text-light-on-surface-variant hover:border-light-primary'
                      }`}
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          isWishlisted(inspectedStone.sku) ? 'fill-current' : ''
                        }`}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAddInspected(inspectedStone)}
                      className="px-5 py-2.5 bg-light-primary text-light-on-primary rounded-sm font-body text-label-lg uppercase tracking-wider hover:bg-light-secondary transition-colors cursor-pointer"
                    >
                      Add to Bag
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Shopping Bag Slide-Over Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/55 flex justify-end"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-light-surface-container-lowest h-full flex flex-col shadow-2xl border-l border-light-outline-variant"
            >
              <div className="p-gutter-lg border-b border-light-outline-variant flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-light-secondary" />
                  <h2 className="font-display text-headline-md text-light-on-surface">
                    Your Atelier Bag
                  </h2>
                </div>
                <button
                  type="button"
                  aria-label="Close bag"
                  onClick={() => {
                    setIsCartOpen(false);
                    setCheckoutSuccess(false);
                  }}
                  className="p-2 rounded-full hover:bg-light-surface-container"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-md">
                {checkoutSuccess ? (
                  <div className="my-auto text-center flex flex-col items-center gap-3 p-6 bg-light-surface-container-low rounded-md border border-light-outline-variant">
                    <div className="w-12 h-12 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center">
                      <Check className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-headline-md text-light-on-surface">
                      Concierge Order Reserved
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      A senior New York gemologist has locked your parcel and will reach out with armored FedEx Priority transit insurance details.
                    </p>
                    <Link
                      href="/catalog"
                      onClick={() => {
                        setIsCartOpen(false);
                        setCheckoutSuccess(false);
                      }}
                      className="mt-2 px-5 py-2.5 bg-light-primary text-light-on-primary rounded-sm font-body text-label-md uppercase tracking-wider"
                    >
                      Continue Exploring
                    </Link>
                  </div>
                ) : cart.length === 0 ? (
                  <div className="my-auto text-center flex flex-col items-center gap-3 py-12">
                    <ShoppingBag className="w-10 h-10 text-light-outline" />
                    <p className="font-display text-title-lg text-light-on-surface">
                      Your atelier bag is empty
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant max-w-xs">
                      Explore GIA, IGI, and AGL certified loose gemstones or bespoke pieces to begin your selection.
                    </p>
                    <Link
                      href="/catalog"
                      onClick={() => setIsCartOpen(false)}
                      className="mt-2 px-5 py-2.5 bg-light-primary text-light-on-primary rounded-sm font-body text-label-md uppercase tracking-wider"
                    >
                      Browse Loose Gemstones
                    </Link>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-3 p-3 rounded-sm border border-light-outline-variant bg-light-surface-container-low"
                    >
                      <img
                        src={item.img}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-20 h-20 object-cover rounded-sm shrink-0 bg-white border border-light-outline-variant"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-body text-title-md text-light-on-surface truncate">
                              {item.title}
                            </p>
                            <button
                              type="button"
                              aria-label="Remove item"
                              onClick={() => removeFromCart(item.id)}
                              className="text-light-on-surface-variant hover:text-light-error"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="font-body text-label-sm text-light-on-surface-variant">
                            {item.setting}
                          </p>
                        </div>
                        <div className="flex items-center justify-between pt-2">
                          <div className="flex items-center border border-light-outline-variant rounded-sm bg-light-surface-container-lowest">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => updateCartQty(item.id, item.qty - 1)}
                              className="p-1 text-light-on-surface hover:bg-light-surface-container"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2.5 font-mono text-mono-sm tabular-nums">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() => updateCartQty(item.id, item.qty + 1)}
                              className="p-1 text-light-on-surface hover:bg-light-surface-container"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="font-mono text-mono-md text-light-primary font-medium tabular-nums">
                            {formatPrice(item.priceUsd * item.qty)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && !checkoutSuccess && (
                <div className="p-gutter-lg border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      Insured Armored Courier
                    </span>
                    <span className="font-body text-label-md text-light-primary uppercase font-semibold">
                      Complimentary
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-light-outline-variant pt-2">
                    <span className="font-body text-title-md text-light-on-surface">Subtotal</span>
                    <span className="font-mono text-title-lg font-medium text-light-primary tabular-nums">
                      {formatPrice(cartSubtotalUsd)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      clearCart();
                      setCheckoutSuccess(true);
                    }}
                    className="w-full py-3 bg-light-primary text-light-on-primary rounded-sm font-body text-label-lg uppercase tracking-wider hover:bg-light-secondary transition-colors cursor-pointer"
                  >
                    Reserve &amp; Request Concierge Checkout
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Wishlist Drawer */}
      <AnimatePresence>
        {isWishlistOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsWishlistOpen(false)}
            className="fixed inset-0 z-50 bg-black/55 flex justify-end"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-light-surface-container-lowest h-full flex flex-col shadow-2xl border-l border-light-outline-variant"
            >
              <div className="p-gutter-lg border-b border-light-outline-variant flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-light-secondary" />
                  <h2 className="font-display text-headline-md text-light-on-surface">
                    Saved Shortlist ({wishlistStones.length})
                  </h2>
                </div>
                <button
                  type="button"
                  aria-label="Close shortlist"
                  onClick={() => setIsWishlistOpen(false)}
                  className="p-2 rounded-full hover:bg-light-surface-container"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-md">
                {wishlistStones.length === 0 ? (
                  <div className="my-auto text-center flex flex-col items-center gap-3 py-12">
                    <Heart className="w-10 h-10 text-light-outline" />
                    <p className="font-display text-title-lg text-light-on-surface">
                      No saved gemstones yet
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant max-w-xs">
                      Click the heart icon on any gemstone to shortlist and compare proportions side-by-side.
                    </p>
                  </div>
                ) : (
                  wishlistStones.map((stone) => (
                    <div
                      key={stone.sku}
                      className="flex gap-3 p-3 rounded-sm border border-light-outline-variant bg-light-surface-container-low"
                    >
                      <img
                        src={stone.img}
                        alt={stone.title}
                        referrerPolicy="no-referrer"
                        className="w-20 h-20 object-cover rounded-sm shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <p className="font-body text-title-md text-light-on-surface truncate">
                            {stone.title}
                          </p>
                          <p className="font-mono text-mono-sm text-light-secondary tabular-nums">
                            {formatPrice(stone.price)} · {stone.cert}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 pt-2">
                          <button
                            type="button"
                            onClick={() => {
                              setIsWishlistOpen(false);
                              setInspectedStone(stone);
                            }}
                            className="px-3 py-1 bg-light-primary text-light-on-primary rounded-sm font-body text-label-sm uppercase"
                          >
                            Inspect
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(stone.sku)}
                            className="px-2 py-1 text-light-on-surface-variant hover:text-light-error font-body text-label-sm"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
              {wishlistStones.length > 0 && (
                <div className="p-gutter-lg border-t border-light-outline-variant">
                  <Link
                    href="/catalog?tab=compare"
                    onClick={() => setIsWishlistOpen(false)}
                    className="block w-full text-center py-3 bg-light-primary text-light-on-primary rounded-sm font-body text-label-lg uppercase tracking-wider hover:bg-light-secondary transition-colors"
                  >
                    Compare Shortlist in Catalog
                  </Link>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. Instant Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSearchOpen(false)}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-start justify-center pt-20 p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-2xl overflow-hidden"
            >
              <div className="p-4 border-b border-light-outline-variant flex items-center gap-3">
                <Search className="w-5 h-5 text-light-secondary shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by gemstone, origin, cut, or SKU (e.g. Emerald, Muzo, Paraiba)..."
                  className="flex-1 bg-transparent font-body text-body-lg text-light-on-surface placeholder:text-light-outline focus:outline-none"
                />
                <button
                  type="button"
                  aria-label="Close search"
                  onClick={() => setIsSearchOpen(false)}
                  className="p-1.5 rounded-full hover:bg-light-surface-container"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="max-h-96 overflow-y-auto p-3 flex flex-col gap-1">
                {searchResults.map((stone) => (
                  <button
                    key={stone.sku}
                    type="button"
                    onClick={() => {
                      setIsSearchOpen(false);
                      setInspectedStone(stone);
                    }}
                    className="w-full text-left flex items-center justify-between p-2.5 rounded-sm hover:bg-light-surface-container transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={stone.img}
                        alt={stone.title}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 object-cover rounded-sm shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-body text-title-md text-light-on-surface truncate">
                          {stone.title}
                        </p>
                        <p className="font-body text-label-sm text-light-on-surface-variant">
                          {stone.cert} · {stone.origin} · {stone.sku}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-mono-md text-light-primary tabular-nums shrink-0 ml-3">
                      {formatPrice(stone.price)}
                    </span>
                  </button>
                ))}
              </div>
              <div className="px-4 py-3 bg-light-surface-container-low border-t border-light-outline-variant flex items-center justify-between">
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  {searchResults.length} certified stones matched
                </span>
                <Link
                  href={`/catalog${searchQuery ? `?q=${encodeURIComponent(searchQuery)}` : ''}`}
                  onClick={() => setIsSearchOpen(false)}
                  className="font-body text-label-sm text-light-primary uppercase tracking-wider hover:underline"
                >
                  Open Full Filtered Catalog →
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. Account / Concierge Drawer */}
      <AnimatePresence>
        {isAccountOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsAccountOpen(false)}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-2xl p-6 flex flex-col gap-gutter-md"
            >
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
                <div>
                  <span className="font-body text-label-sm text-light-secondary uppercase tracking-widest">
                    Zambial Private Client Desk
                  </span>
                  <h2 className="font-display text-headline-md text-light-on-surface">
                    Client Concierge &amp; Sourcing
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAccountOpen(false)}
                  className="p-2 rounded-full hover:bg-light-surface-container"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex gap-2 border-b border-light-outline-variant pb-3">
                <button
                  type="button"
                  onClick={() => setAccountTab('concierge')}
                  className={`px-3 py-1.5 rounded-sm font-body text-label-md uppercase tracking-wider ${
                    accountTab === 'concierge'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low text-light-on-surface'
                  }`}
                >
                  Fifth Ave Salon
                </button>
                <button
                  type="button"
                  onClick={() => setAccountTab('parcel')}
                  className={`px-3 py-1.5 rounded-sm font-body text-label-md uppercase tracking-wider ${
                    accountTab === 'parcel'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low text-light-on-surface'
                  }`}
                >
                  Request Private Sourcing
                </button>
              </div>

              {accountTab === 'concierge' ? (
                <div className="flex flex-col gap-3">
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Direct access to our Fifth Avenue gemological laboratory and bench jewelers for custom mountings, GIA certificate verification, and armored home previews.
                  </p>
                  <div className="bg-light-surface-container-low p-4 rounded-sm border border-light-outline-variant flex flex-col gap-1.5 font-body text-body-md">
                    <span className="font-semibold text-light-on-surface">New York Diamond District Flagship</span>
                    <span className="text-light-on-surface-variant">50 W 47th St, Suite 1800, New York, NY</span>
                    <span className="text-light-primary font-medium tabular-nums">+1 (212) 575-1672</span>
                  </div>
                  <Link
                    href="/appointments"
                    onClick={() => setIsAccountOpen(false)}
                    className="mt-2 text-center py-2.5 bg-light-primary text-light-on-primary rounded-sm font-body text-label-md uppercase tracking-wider hover:bg-light-secondary"
                  >
                    Book 1-on-1 Video Appointment
                  </Link>
                </div>
              ) : parcelRequestSent ? (
                <div className="p-4 bg-light-surface-container-low rounded-sm border border-light-primary/30 text-center flex flex-col items-center gap-2">
                  <Check className="w-7 h-7 text-light-primary" />
                  <p className="font-display text-title-lg text-light-on-surface">
                    Sourcing Brief Logged
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Our Antwerp and Colombo vault buyers will prepare 4K macro videos within 24 hours.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setParcelRequestSent(true);
                  }}
                  className="flex flex-col gap-3"
                >
                  <input
                    type="text"
                    required
                    placeholder="Desired Gemstone, Shape & Carat (e.g. 3ct Unheated Muzo)"
                    className="px-3 py-2 border border-light-outline-variant rounded-sm font-body text-body-md"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your Private Email *"
                    className="px-3 py-2 border border-light-outline-variant rounded-sm font-body text-body-md"
                  />
                  <button
                    type="submit"
                    className="py-2.5 bg-light-primary text-light-on-primary rounded-sm font-body text-label-md uppercase tracking-wider hover:bg-light-secondary"
                  >
                    Submit Vault Request
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 6. Journal Article Modal */}
      <AnimatePresence>
        {activeJournalGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveJournalGuide(null)}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.article
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto"
            >
              <div className="h-56 relative overflow-hidden bg-light-primary">
                <img
                  src={activeJournalGuide.heroImg}
                  alt={activeJournalGuide.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-85"
                />
                <button
                  type="button"
                  aria-label="Close journal guide"
                  onClick={() => setActiveJournalGuide(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-light-surface-container-lowest/90 text-light-on-surface"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 lg:p-8 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="font-body text-label-sm text-light-secondary uppercase tracking-widest">
                    {activeJournalGuide.category}
                  </span>
                  <span className="font-body text-label-sm text-light-on-surface-variant">
                    {activeJournalGuide.readTime}
                  </span>
                </div>
                <h2 className="font-display text-headline-lg text-light-on-surface">
                  {activeJournalGuide.title}
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant">
                  {activeJournalGuide.summary}
                </p>
                <div className="flex flex-col gap-4 pt-2 border-t border-light-outline-variant">
                  {activeJournalGuide.sections.map((sec) => (
                    <div key={sec.heading}>
                      <h3 className="font-display text-title-lg font-medium text-light-on-surface">
                        {sec.heading}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                        {sec.body}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between">
                  <Link
                    href={`/catalog?type=${encodeURIComponent(activeJournalGuide.relatedType)}`}
                    onClick={() => setActiveJournalGuide(null)}
                    className="px-5 py-2.5 bg-light-primary text-light-on-primary rounded-sm font-body text-label-md uppercase tracking-wider hover:bg-light-secondary transition-colors"
                  >
                    Browse {activeJournalGuide.relatedType} Stones
                  </Link>
                  <button
                    type="button"
                    onClick={() => setActiveJournalGuide(null)}
                    className="font-body text-label-sm uppercase tracking-wider text-light-on-surface-variant hover:text-light-primary"
                  >
                    Close Guide
                  </button>
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 7. Virtual Studio Tour Modal */}
      <AnimatePresence>
        {isVideoTourOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsVideoTourOpen(false)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-dark-surface-container-lowest text-dark-on-surface rounded-md border border-dark-secondary/50 shadow-2xl max-w-3xl w-full overflow-hidden"
            >
              <div className="p-4 border-b border-dark-outline-variant flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Video className="w-5 h-5 text-dark-secondary" />
                  <h3 className="font-display text-title-lg text-dark-on-surface">
                    Inside Our Fifth Avenue Virtual Gem Studio
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsVideoTourOpen(false)}
                  className="p-1.5 rounded-full hover:bg-dark-surface-container"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="relative h-80 overflow-hidden bg-black">
                <img
                  src={IMAGES.appointments_studio_display}
                  alt="Zambial Fifth Avenue Private Viewing Desk"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                  <div className="flex flex-col gap-1">
                    <span className="inline-flex items-center gap-1.5 font-body text-label-sm text-dark-secondary uppercase tracking-widest">
                      <Sparkles className="w-3.5 h-3.5" /> 4K Macro Gemological Optics
                    </span>
                    <p className="font-display text-headline-md text-white">
                      Inspect natural color zoning under north-daylight &amp; warm tungsten light live with a GIA graduate gemologist.
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-5 flex flex-wrap items-center justify-between gap-4 bg-dark-surface-container-low">
                <div className="flex items-center gap-2 text-dark-on-surface-variant font-body text-body-md">
                  <ShieldCheck className="w-5 h-5 text-dark-secondary shrink-0" />
                  <span>Side-by-side comparison on millimeter hand-scale trays</span>
                </div>
                <Link
                  href="/appointments"
                  onClick={() => setIsVideoTourOpen(false)}
                  className="px-5 py-2.5 bg-dark-secondary text-dark-on-secondary rounded-sm font-body text-label-md uppercase tracking-wider font-semibold"
                >
                  Book Session Now
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
