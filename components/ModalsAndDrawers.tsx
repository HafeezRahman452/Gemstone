'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Award,
  Calendar,
  CheckCircle2,
  Heart,
  LogIn,
  LogOut,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { useStore } from './StoreContext';
import { GEMSTONES, gemTypeToSlug, JOURNAL_GUIDES, type Gemstone } from '@/lib/gemstones';
import { IMAGES } from '@/lib/images';

export function ModalsAndDrawers() {
  const {
    user,
    isAdmin,
    activeModal,
    setActiveModal,
    inspectedStone,
    inspectStone,
    journalIndex,
    openJournal,
    toast,
    bag,
    wishlist,
    savedDesigns,
    appointments,
    orders,
    formatPrice,
    addToBag,
    removeFromBag,
    updateBagQty,
    toggleWishlist,
    isWishlisted,
    signInClient,
    signOutClient,
    deleteSavedDesign,
    cancelAppointment,
    submitOrder,
  } = useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Gemstone[]>(GEMSTONES.slice(0, 6));
  const [searching, setSearching] = useState(false);
  const [shippingNote, setShippingNote] = useState('Armored Insured Courier · Signature Required');
  const [reserving, setReserving] = useState(false);

  useEffect(() => {
    if (activeModal !== 'search') return;
    let active = true;
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await fetch(`/api/gemstones?q=${encodeURIComponent(searchQuery)}`);
        const data = await res.json();
        if (active && Array.isArray(data?.gemstones)) {
          setSearchResults(data.gemstones);
        }
      } finally {
        if (active) setSearching(false);
      }
    }, 180);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [searchQuery, activeModal]);

  const bagSubtotal = bag.reduce((sum, i) => sum + i.priceUsd * i.qty, 0);

  async function handleCheckout() {
    setReserving(true);
    try {
      await submitOrder(shippingNote);
    } finally {
      setReserving(false);
    }
  }

  return (
    <>
      {/* Live Notification Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 max-w-sm bg-dark-surface-container-lowest text-dark-on-surface border border-dark-secondary px-5 py-3.5 shadow-2xl flex items-center gap-3 text-xs leading-snug"
        >
          <CheckCircle2 className="w-4 h-4 text-dark-secondary shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Backdrop */}
      {activeModal && (
        <div
          onClick={() => setActiveModal(null)}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs"
        />
      )}

      {/* 1. Stone Inspection Modal */}
      {activeModal === 'stone' && inspectedStone && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
          <div className="pointer-events-auto relative w-full max-w-3xl bg-light-surface-container-lowest border border-light-outline-variant shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              aria-label="Close gemstone details"
              className="absolute top-4 right-4 z-10 p-2 bg-light-surface-container-lowest/90 border border-light-outline-variant text-light-on-surface hover:border-light-primary"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 relative aspect-square md:aspect-auto bg-dark-surface-container-lowest">
                <img
                  src={inspectedStone.img}
                  alt={inspectedStone.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="md:col-span-7 p-6 sm:p-8 space-y-5">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-light-secondary mb-1">
                    {inspectedStone.sku} · {inspectedStone.cert} Lab Report Included
                  </p>
                  <h2 className="font-display text-3xl text-light-on-surface">
                    {inspectedStone.title}
                  </h2>
                  <p className="text-sm text-light-on-surface-variant mt-2 leading-relaxed">
                    {inspectedStone.tagline}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 py-4 border-y border-light-outline-variant text-xs">
                  <div>
                    <span className="text-light-on-surface-variant block">Carat &amp; Cut</span>
                    <span className="font-mono font-medium text-light-on-surface">
                      {inspectedStone.carat.toFixed(2)} ct · {inspectedStone.shape}
                    </span>
                  </div>
                  <div>
                    <span className="text-light-on-surface-variant block">Dimensions</span>
                    <span className="font-mono font-medium text-light-on-surface">
                      {inspectedStone.dimensionsMm}
                    </span>
                  </div>
                  <div>
                    <span className="text-light-on-surface-variant block">Mine Origin</span>
                    <span className="font-medium text-light-on-surface">
                      {inspectedStone.origin}
                    </span>
                  </div>
                  <div>
                    <span className="text-light-on-surface-variant block">Treatment Disclosure</span>
                    <span className="font-medium text-light-on-surface">
                      {inspectedStone.treatment}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs text-light-on-surface-variant block">Loose Parcel Price</span>
                    <span className="font-mono text-2xl text-light-primary tabular-nums font-semibold">
                      {formatPrice(inspectedStone.priceUsd)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(inspectedStone)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-light-outline-variant text-xs hover:border-light-primary transition-colors"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isWishlisted(inspectedStone.sku)
                          ? 'fill-current text-light-secondary'
                          : 'text-light-on-surface-variant'
                      }`}
                    />
                    {isWishlisted(inspectedStone.sku) ? 'Shortlisted' : 'Save'}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <Link
                    href={`/builder?sku=${encodeURIComponent(inspectedStone.sku)}`}
                    onClick={() => setActiveModal(null)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3.5 bg-light-primary text-light-on-primary text-xs font-semibold tracking-[0.12em] uppercase hover:bg-light-primary-container transition-colors"
                  >
                    <Sparkles className="w-4 h-4" />
                    Set in Custom Ring
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      addToBag({
                        sku: inspectedStone.sku,
                        title: inspectedStone.title,
                        setting: 'Loose Certified Parcel (Sealed Lab Dossier)',
                        priceUsd: inspectedStone.priceUsd,
                        img: inspectedStone.img,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 px-4 py-3.5 border border-light-primary text-light-primary text-xs font-semibold tracking-[0.12em] uppercase hover:bg-light-surface-container-low transition-colors"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Acquire Loose Stone
                  </button>
                </div>
                <Link
                  href={`/${gemTypeToSlug(inspectedStone.type)}/basic-search?sku=${encodeURIComponent(inspectedStone.sku)}`}
                  onClick={() => setActiveModal(null)}
                  className="block text-center text-xs font-semibold uppercase tracking-[0.12em] text-light-secondary hover:text-light-primary transition-colors pt-1"
                >
                  Open {inspectedStone.type} Basic Search &amp; 4C Comparison →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Atelier Bag Drawer */}
      {activeModal === 'bag' && (
        <aside className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-light-surface-container-lowest border-l border-light-outline-variant shadow-2xl flex flex-col">
          <div className="px-6 py-5 border-b border-light-outline-variant flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-light-primary" />
              <h2 className="font-display text-2xl text-light-on-surface">Atelier Bag</h2>
            </div>
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              aria-label="Close bag"
              className="p-1.5 text-light-on-surface-variant hover:text-light-on-surface"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            {bag.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <p className="font-display text-2xl text-light-on-surface">Your Atelier Bag is Empty</p>
                <p className="text-xs text-light-on-surface-variant max-w-xs mx-auto leading-relaxed">
                  Select a GIA or AGL certified gemstone or craft a custom heirloom piece in the Ring Studio.
                </p>
                <Link
                  href="/catalog"
                  onClick={() => setActiveModal(null)}
                  className="inline-block px-5 py-2.5 bg-light-primary text-light-on-primary text-xs uppercase tracking-widest"
                >
                  Browse Loose Vault
                </Link>
              </div>
            ) : (
              bag.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 pb-5 border-b border-light-outline-variant"
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 object-cover bg-dark-surface-container-lowest shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <p className="text-[11px] font-mono text-light-secondary">{item.sku}</p>
                    <h3 className="font-display text-lg text-light-on-surface leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs text-light-on-surface-variant">{item.setting}</p>
                    <div className="pt-2 flex items-center justify-between">
                      <div className="inline-flex items-center border border-light-outline-variant">
                        <button
                          type="button"
                          onClick={() => updateBagQty(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="p-1.5 hover:bg-light-surface-container-low"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-mono tabular-nums">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateBagQty(item.id, 1)}
                          aria-label="Increase quantity"
                          className="p-1.5 hover:bg-light-surface-container-low"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="font-mono text-sm font-medium tabular-nums">
                        {formatPrice(item.priceUsd * item.qty)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromBag(item.id)}
                        aria-label="Remove item"
                        className="text-light-on-surface-variant hover:text-light-error"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {bag.length > 0 && (
            <div className="p-6 border-t border-light-outline-variant bg-light-surface-container-low space-y-4">
              <div>
                <label className="text-[11px] font-mono uppercase tracking-wider text-light-on-surface-variant block mb-1.5">
                  Courier &amp; Sizing Instruction
                </label>
                <input
                  type="text"
                  maxLength={300}
                  value={shippingNote}
                  onChange={(e) => setShippingNote(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-light-surface-container-lowest border border-light-outline-variant focus:outline-none focus:border-light-primary"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-light-on-surface-variant">Insured Subtotal</span>
                <span className="font-mono text-xl font-semibold text-light-primary tabular-nums">
                  {formatPrice(bagSubtotal)}
                </span>
              </div>

              <button
                type="button"
                disabled={reserving}
                onClick={handleCheckout}
                className="w-full py-3.5 bg-light-primary text-light-on-primary text-xs font-semibold tracking-[0.14em] uppercase hover:bg-light-primary-container transition-colors disabled:opacity-50"
              >
                {reserving
                  ? 'Locking Vault Reservation...'
                  : user
                    ? 'Reserve Insured Order'
                    : 'Sign In to Reserve Order'}
              </button>
            </div>
          )}
        </aside>
      )}

      {/* 3. Shortlist / Wishlist Drawer */}
      {activeModal === 'wishlist' && (
        <aside className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-light-surface-container-lowest border-l border-light-outline-variant shadow-2xl flex flex-col">
          <div className="px-6 py-5 border-b border-light-outline-variant flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-light-secondary" />
              <h2 className="font-display text-2xl text-light-on-surface">Saved Shortlist</h2>
            </div>
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              aria-label="Close shortlist"
              className="p-1.5 text-light-on-surface-variant hover:text-light-on-surface"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {wishlist.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <p className="font-display text-2xl text-light-on-surface">No Shortlisted Gems Yet</p>
                <p className="text-xs text-light-on-surface-variant max-w-xs mx-auto">
                  Tap the heart icon on any certified gemstone to sync it across sessions.
                </p>
              </div>
            ) : (
              wishlist.map((stone) => (
                <div
                  key={stone.sku}
                  className="p-3 border border-light-outline-variant flex gap-3.5 items-center"
                >
                  <img
                    src={stone.img}
                    alt={stone.title}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 object-cover bg-dark-surface-container-lowest shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-mono text-light-secondary">{stone.sku}</p>
                    <p className="font-display text-base text-light-on-surface truncate">
                      {stone.title}
                    </p>
                    <p className="font-mono text-xs text-light-primary tabular-nums">
                      {formatPrice(stone.priceUsd)}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <button
                      type="button"
                      onClick={() => inspectStone(stone)}
                      className="px-2.5 py-1 bg-light-primary text-light-on-primary text-[11px]"
                    >
                      Inspect
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(stone)}
                      className="px-2.5 py-1 border border-light-outline-variant text-[11px] hover:border-light-error"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </aside>
      )}

      {/* 4. Instant Search Modal */}
      {activeModal === 'search' && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 pointer-events-none">
          <div className="pointer-events-auto w-full max-w-2xl bg-light-surface-container-lowest border border-light-outline-variant shadow-2xl overflow-hidden">
            <div className="p-4 border-b border-light-outline-variant flex items-center gap-3">
              <Search className="w-5 h-5 text-light-primary shrink-0" />
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search SKU, Zambian Emerald, Pigeon Blood, Ceylon, Cushion..."
                className="flex-1 text-sm bg-transparent focus:outline-none text-light-on-surface"
              />
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close search"
                className="p-1.5 text-light-on-surface-variant hover:text-light-on-surface"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-4 divide-y divide-light-outline-variant">
              {searching ? (
                <p className="py-8 text-center text-xs font-mono text-light-on-surface-variant">
                  Querying Certified Vault API...
                </p>
              ) : searchResults.length === 0 ? (
                <p className="py-8 text-center text-xs text-light-on-surface-variant">
                  No loose parcels match &ldquo;{searchQuery}&rdquo;. Try &ldquo;Emerald&rdquo; or &ldquo;Sapphire&rdquo;.
                </p>
              ) : (
                searchResults.map((stone) => (
                  <button
                    key={stone.sku}
                    type="button"
                    onClick={() => inspectStone(stone)}
                    className="w-full py-3 px-2 flex items-center gap-4 text-left hover:bg-light-surface-container-low transition-colors"
                  >
                    <img
                      src={stone.img}
                      alt={stone.title}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 object-cover shrink-0 bg-dark-surface-container-lowest"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-mono text-light-secondary">
                        {stone.sku} · {stone.cert} · {stone.origin}
                      </p>
                      <p className="font-display text-lg text-light-on-surface truncate">
                        {stone.title}
                      </p>
                    </div>
                    <span className="font-mono text-sm text-light-primary tabular-nums shrink-0">
                      {formatPrice(stone.priceUsd)}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* 5. Client Vault & Account Dashboard Modal */}
      {activeModal === 'account' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
          <div className="pointer-events-auto w-full max-w-2xl bg-light-surface-container-lowest border border-light-outline-variant shadow-2xl max-h-[88vh] overflow-y-auto">
            <div className="px-6 py-5 border-b border-light-outline-variant flex items-center justify-between bg-light-surface-container-low">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-light-secondary">
                  Cloud Synchronized Collector Vault
                </p>
                <h2 className="font-display text-2xl text-light-on-surface">
                  {user ? `Welcome, ${user.displayName || 'Collector'}` : 'Sign In to Your Vault'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close vault account"
                className="p-1.5 text-light-on-surface-variant hover:text-light-on-surface"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {!user ? (
                <div className="py-8 text-center space-y-5">
                  <ShieldCheck className="w-10 h-10 text-light-primary mx-auto" />
                  <div className="space-y-2 max-w-md mx-auto">
                    <h3 className="font-display text-2xl text-light-on-surface">
                      Save Bespoke Rings &amp; Reservations
                    </h3>
                    <p className="text-xs text-light-on-surface-variant leading-relaxed">
                      Authenticate once with Google to sync custom ring builds, your private shortlist, Fifth Avenue appointments, and insured orders across devices.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={signInClient}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-light-primary text-light-on-primary text-xs font-semibold tracking-[0.12em] uppercase hover:bg-light-primary-container transition-colors"
                  >
                    <LogIn className="w-4 h-4" />
                    Continue with Google
                  </button>
                </div>
              ) : (
                <>
                  {/* Collector Identity Header */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-light-outline-variant">
                    <div className="flex items-center gap-3">
                      {user.photoURL && (
                        <img
                          src={user.photoURL}
                          alt={user.displayName || 'Collector'}
                          referrerPolicy="no-referrer"
                          className="w-11 h-11 rounded-full object-cover border border-light-secondary"
                        />
                      )}
                      <div>
                        <p className="font-medium text-sm text-light-on-surface">
                          {user.displayName}
                          {isAdmin && (
                            <span className="ml-2 text-[10px] font-mono uppercase tracking-wider text-light-secondary">
                              Atelier Admin
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-light-on-surface-variant">{user.email}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={signOutClient}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-light-outline-variant text-xs hover:border-light-primary transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Sign Out
                    </button>
                  </div>

                  {/* Saved Bespoke Rings */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-light-secondary">
                        Saved Custom Rings ({savedDesigns.length})
                      </h3>
                      <Link
                        href="/builder"
                        onClick={() => setActiveModal(null)}
                        className="text-xs text-light-primary hover:underline"
                      >
                        + New Configuration
                      </Link>
                    </div>
                    {savedDesigns.length === 0 ? (
                      <p className="text-xs text-light-on-surface-variant py-2">
                        No saved bespoke ring drafts yet.
                      </p>
                    ) : (
                      <div className="space-y-2.5">
                        {savedDesigns.map((d) => (
                          <div
                            key={d.designId}
                            className="p-3.5 border border-light-outline-variant flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <p className="font-display text-lg text-light-on-surface truncate">
                                {d.centerStoneTitle}
                              </p>
                              <p className="text-xs text-light-on-surface-variant">
                                {d.settingStyle} · {d.metalType} · Size {d.ringSize}
                                {d.engraving ? ` · "${d.engraving}"` : ''}
                              </p>
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                              <span className="font-mono text-sm font-medium tabular-nums">
                                {formatPrice(d.totalPriceUsd)}
                              </span>
                              <button
                                type="button"
                                onClick={() => deleteSavedDesign(d.designId)}
                                aria-label="Delete saved design"
                                className="text-light-on-surface-variant hover:text-light-error"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Appointments */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-light-secondary">
                        Gemologist Consultations ({appointments.length})
                      </h3>
                      <Link
                        href="/appointments"
                        onClick={() => setActiveModal(null)}
                        className="text-xs text-light-primary hover:underline"
                      >
                        + Schedule Viewing
                      </Link>
                    </div>
                    {appointments.length === 0 ? (
                      <p className="text-xs text-light-on-surface-variant py-2">
                        No upcoming private viewings scheduled.
                      </p>
                    ) : (
                      <div className="space-y-2.5">
                        {appointments.map((a) => (
                          <div
                            key={a.appointmentId}
                            className="p-3.5 border border-light-outline-variant flex items-center justify-between gap-3 text-xs"
                          >
                            <div>
                              <p className="font-medium text-light-on-surface">
                                {a.dateLabel} · {a.timeSlot}
                              </p>
                              <p className="text-light-on-surface-variant">
                                {a.consultationType === 'in-salon'
                                  ? 'Fifth Avenue Private Salon'
                                  : 'Virtual Daylight Inspection'}{' '}
                                · Status: <span className="uppercase font-mono">{a.status}</span>
                              </p>
                            </div>
                            {a.status !== 'cancelled' && (
                              <button
                                type="button"
                                onClick={() => cancelAppointment(a.appointmentId)}
                                className="px-2.5 py-1 border border-light-outline-variant hover:border-light-error text-xs"
                              >
                                Cancel
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Reserved Orders */}
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-light-secondary mb-3">
                      Insured Reservations ({orders.length})
                    </h3>
                    {orders.length === 0 ? (
                      <p className="text-xs text-light-on-surface-variant py-2">
                        No reserved orders yet.
                      </p>
                    ) : (
                      <div className="space-y-2.5">
                        {orders.map((o) => (
                          <div
                            key={o.orderId}
                            className="p-3.5 border border-light-outline-variant flex items-center justify-between text-xs"
                          >
                            <div>
                              <p className="font-mono text-light-primary">{o.orderId}</p>
                              <p className="text-light-on-surface-variant">
                                {o.itemCount} item(s) · Status: <span className="uppercase">{o.status}</span>
                              </p>
                            </div>
                            <span className="font-mono text-sm font-medium tabular-nums">
                              {formatPrice(o.subtotalUsd)}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 6. Gemological Journal Modal */}
      {activeModal === 'journal' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
          <div className="pointer-events-auto relative w-full max-w-2xl bg-light-surface-container-lowest border border-light-outline-variant shadow-2xl p-6 sm:p-8 max-h-[85vh] overflow-y-auto space-y-5">
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              aria-label="Close journal"
              className="absolute top-4 right-4 p-2 text-light-on-surface-variant hover:text-light-on-surface"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-wrap gap-2 pr-8">
              {JOURNAL_GUIDES.map((g, idx) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => openJournal(idx)}
                  className={`px-3 py-1.5 text-xs border transition-colors ${
                    journalIndex === idx
                      ? 'bg-light-primary text-light-on-primary border-light-primary'
                      : 'border-light-outline-variant text-light-on-surface-variant'
                  }`}
                >
                  Guide 0{idx + 1}
                </button>
              ))}
            </div>

            {JOURNAL_GUIDES[journalIndex] && (
              <div className="space-y-4">
                <p className="text-xs font-mono uppercase tracking-[0.14em] text-light-secondary">
                  {JOURNAL_GUIDES[journalIndex].readTime} · Collector Monograph
                </p>
                <h2 className="font-display text-3xl text-light-on-surface">
                  {JOURNAL_GUIDES[journalIndex].title}
                </h2>
                <p className="text-sm font-medium text-light-on-surface leading-relaxed">
                  {JOURNAL_GUIDES[journalIndex].summary}
                </p>
                <div className="space-y-3 text-sm text-light-on-surface-variant leading-relaxed">
                  {JOURNAL_GUIDES[journalIndex].paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 7. Inside the Atelier Video / Story Modal */}
      {activeModal === 'video' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
          <div className="pointer-events-auto relative w-full max-w-3xl bg-dark-surface-container-lowest text-dark-on-surface border border-dark-outline-variant shadow-2xl overflow-hidden">
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              aria-label="Close atelier showcase"
              className="absolute top-4 right-4 z-10 p-2 bg-black/60 border border-dark-outline-variant text-dark-on-surface hover:border-dark-secondary"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="relative aspect-video overflow-hidden">
              <img
                src={IMAGES.atelierStudio}
                alt="Fifth Avenue Master Bench & Gemologist Desk"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 space-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-dark-secondary">
                  <Award className="w-4 h-4" /> Fifth Avenue New York
                </span>
                <h2 className="font-display text-3xl">Hand-Forged Couture Benchmarks</h2>
                <p className="text-sm text-dark-on-surface-variant max-w-xl">
                  Every loose parcel is laser-inscribed on girdle or sealed with matching GIA &amp; AGL dossiers before bespoke prong work begins.
                </p>
              </div>
            </div>
            <div className="p-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-dark-on-surface-variant">
                Book a live 10× daylight loupe comparison directly with our head gemologist.
              </p>
              <Link
                href="/appointments"
                onClick={() => setActiveModal(null)}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-dark-secondary text-dark-on-secondary text-xs font-semibold uppercase tracking-widest"
              >
                <Calendar className="w-4 h-4" />
                Schedule Viewing
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
