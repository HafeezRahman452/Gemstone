'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { Gemstone, JournalGuide } from '@/lib/gemstones';

export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'CAD';

export interface CartItem {
  id: string;
  sku: string;
  title: string;
  meta: string;
  priceUsd: number;
  img: string;
  setting: string;
  qty: number;
}

interface StoreContextValue {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  formatPrice: (usd: number) => string;
  cart: CartItem[];
  cartCount: number;
  cartSubtotalUsd: number;
  addToCart: (item: Omit<CartItem, 'qty'>) => void;
  updateCartQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  isWishlisted: (id: string) => boolean;
  inspectedStone: Gemstone | null;
  setInspectedStone: (stone: Gemstone | null) => void;
  activeJournalGuide: JournalGuide | null;
  setActiveJournalGuide: (guide: JournalGuide | null) => void;
  isCartOpen: boolean;
  setIsCartOpen: (v: boolean) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (v: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (v: boolean) => void;
  isAccountOpen: boolean;
  setIsAccountOpen: (v: boolean) => void;
  isVideoTourOpen: boolean;
  setIsVideoTourOpen: (v: boolean) => void;
}

const CURRENCY_CONFIG: Record<CurrencyCode, { symbol: string; rate: number }> = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.79 },
  CAD: { symbol: 'CA$', rate: 1.38 },
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [inspectedStone, setInspectedStone] = useState<Gemstone | null>(null);
  const [activeJournalGuide, setActiveJournalGuide] = useState<JournalGuide | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isVideoTourOpen, setIsVideoTourOpen] = useState(false);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const savedCart = localStorage.getItem('zambial_cart_v1');
        const savedWish = localStorage.getItem('zambial_wishlist_v1');
        const savedCurrency = localStorage.getItem('zambial_currency_v1') as CurrencyCode | null;
        if (savedCart) setCart(JSON.parse(savedCart));
        if (savedWish) setWishlist(JSON.parse(savedWish));
        if (savedCurrency && CURRENCY_CONFIG[savedCurrency]) setCurrency(savedCurrency);
      } catch {
        // Ignore storage access failures
      } finally {
        setHydrated(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem('zambial_cart_v1', JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem('zambial_wishlist_v1', JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem('zambial_currency_v1', currency);
    } catch {
      // Ignore
    }
  }, [currency, hydrated]);

  const formatPrice = useMemo(() => {
    const cfg = CURRENCY_CONFIG[currency];
    return (usd: number) => {
      const converted = Math.round(usd * cfg.rate);
      return `${cfg.symbol}${converted.toLocaleString('en-US')}`;
    };
  }, [currency]);

  const addToCart = (item: Omit<CartItem, 'qty'>) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.id === item.id && i.setting === item.setting);
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [...prev, { ...item, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateCartQty = (id: string, qty: number) => {
    setCart((prev) =>
      qty <= 0 ? prev.filter((i) => i.id !== id) : prev.map((i) => (i.id === id ? { ...i, qty } : i))
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const isWishlisted = (id: string) => wishlist.includes(id);

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.qty, 0), [cart]);
  const cartSubtotalUsd = useMemo(
    () => cart.reduce((acc, item) => acc + item.priceUsd * item.qty, 0),
    [cart]
  );

  return (
    <StoreContext.Provider
      value={{
        currency,
        setCurrency,
        formatPrice,
        cart,
        cartCount,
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
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
