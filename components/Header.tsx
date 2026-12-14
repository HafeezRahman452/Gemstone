'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Calendar,
  ChevronDown,
  Gem,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  User as UserIcon,
  X,
} from 'lucide-react';
import { useStore, type CurrencyCode } from './StoreContext';
import { IMAGES } from '@/lib/images';

type MegaKey = 'Gemstones' | 'Diamonds' | 'Jewelry' | 'Bespoke' | 'Make Your Own' | 'Gifts';

interface MegaColumn {
  heading: string;
  links: { label: string; href: string }[];
}

const MEGA_MENUS: Record<
  MegaKey,
  { columns: MegaColumn[]; featureTitle: string; featureSubtitle: string; featureHref: string; img: string }
> = {
  Gemstones: {
    columns: [
      {
        heading: 'Precious Colored Stones',
        links: [
          { label: 'Zambian Emeralds', href: '/emerald/basic-search' },
          { label: 'Ceylon Blue Sapphires', href: '/sapphire/basic-search' },
          { label: 'Mozambique Rubies', href: '/ruby/basic-search' },
          { label: 'Color-Change Alexandrite', href: '/alexandrite/basic-search' },
          { label: 'Padparadscha Sapphires', href: '/padparadscha/basic-search' },
        ],
      },
      {
        heading: 'Rare & Collector Gems',
        links: [
          { label: 'Mahenge & Red Spinel', href: '/spinel/basic-search' },
          { label: 'Tsavorite Green Garnet', href: '/tsavorite-garnet/basic-search' },
          { label: 'Hessonite Garnet', href: '/hessonite-garnet/basic-search' },
          { label: 'Copper Paraiba Tourmaline', href: '/paraiba/basic-search' },
          { label: 'Morganite & Aquamarine', href: '/morganite/basic-search' },
        ],
      },
    ],
    featureTitle: 'All 13 Certified Varieties',
    featureSubtitle: 'Direct-from-source gems graded by GIA, AGL & IGI.',
    featureHref: '/all/basic-search',
    img: IMAGES.alexandriteOval,
  },
  Diamonds: {
    columns: [
      {
        heading: 'Shop by Silhouette',
        links: [
          { label: 'Elongated Oval Diamonds', href: '/diamond/basic-search' },
          { label: 'Architectural Emerald Cut', href: '/catalog?type=Diamond&shape=Emerald+Cut' },
          { label: 'Old Mine Cushion', href: '/catalog?type=Diamond&shape=Cushion' },
          { label: 'All Natural Diamonds', href: '/diamond/basic-search' },
        ],
      },
      {
        heading: 'Signature Standards',
        links: [
          { label: 'Type IIa Colorless (D–F)', href: '/diamond/basic-search' },
          { label: 'Pair with Three-Stone Mount', href: '/builder?sku=ZMB-DM-8011' },
        ],
      },
    ],
    featureTitle: 'Type IIa Investment Brilliance',
    featureSubtitle: 'Zero-bowtie optical symmetry verified by GIA.',
    featureHref: '/diamond/basic-search',
    img: IMAGES.diamondOvalSolitaire,
  },
  Jewelry: {
    columns: [
      {
        heading: 'Preset Fine Jewelry',
        links: [
          { label: 'All Ready-to-Ship Jewelry', href: '/jewelry' },
          { label: 'Engagement & Couture Rings', href: '/jewelry?category=Rings' },
          { label: 'Gemstone & Diamond Pendants', href: '/jewelry?category=Pendants' },
          { label: 'Stud & Cluster Earrings', href: '/jewelry?category=Earrings' },
        ],
      },
      {
        heading: 'Custom Metalcraft',
        links: [
          { label: 'Platinum 950 Settings', href: '/builder' },
          { label: '18K Champagne Gold', href: '/builder' },
        ],
      },
    ],
    featureTitle: 'Fifth Avenue Preset Creations',
    featureSubtitle: 'Ready-to-ship rings, pendants, and matched sapphire earrings.',
    featureHref: '/jewelry',
    img: IMAGES.emeraldDiamondPendant,
  },
  Bespoke: {
    columns: [
      {
        heading: 'Commission Workflow',
        links: [
          { label: '01. Select Certified Center Stone', href: '/builder' },
          { label: '02. Architectural Mount & CAD', href: '/builder' },
          { label: '03. Private Sourcing Brief', href: '#vault-sourcing' },
        ],
      },
      {
        heading: 'Gemological Desk',
        links: [
          { label: 'Fifth Avenue Salon Viewing', href: '/appointments' },
          { label: 'Live Daylight Video Inspection', href: '/appointments' },
        ],
      },
    ],
    featureTitle: 'One-of-One Couture Design',
    featureSubtitle: 'Full 48-hour CAD proportions before casting.',
    featureHref: '/appointments',
    img: IMAGES.bespokeEmeraldLady,
  },
  'Make Your Own': {
    columns: [
      {
        heading: '3-Step Ring Studio',
        links: [
          { label: 'Start with an Emerald', href: '/builder?sku=ZMB-EM-1042' },
          { label: 'Start with a Ceylon Sapphire', href: '/builder?sku=ZMB-SP-3011' },
          { label: 'Start with a Pigeon-Blood Ruby', href: '/builder?sku=ZMB-RB-2041' },
        ],
      },
      {
        heading: 'Saved Vault Configurations',
        links: [
          { label: 'Open Custom Ring Configurator', href: '/builder' },
        ],
      },
    ],
    featureTitle: 'Interactive 3-Step Ring Studio',
    featureSubtitle: 'Live carat, metal, side-diamond & engraving pricing.',
    featureHref: '/builder',
    img: IMAGES.sapphireRoyal,
  },
  Gifts: {
    columns: [
      {
        heading: 'Milestone Birthstones',
        links: [
          { label: 'May — Zambian Emerald', href: '/catalog?type=Emerald' },
          { label: 'July — Unheated Ruby', href: '/catalog?type=Ruby' },
          { label: 'September — Royal Sapphire', href: '/catalog?type=Sapphire' },
          { label: 'December — Merelani Tanzanite', href: '/catalog?type=Tanzanite' },
        ],
      },
      {
        heading: 'Collector Keepsakes',
        links: [
          { label: 'Curated Gifts Under $10,000', href: '/catalog?maxPrice=10000' },
          { label: 'Private Gift Concierge', href: '/appointments' },
        ],
      },
    ],
    featureTitle: 'Signature Emerald Gift Presentation',
    featureSubtitle: 'Supple calfskin vault box & sealed lab dossiers.',
    featureHref: '/catalog',
    img: IMAGES.padparadschaOval,
  },
};

const NAV_TABS: MegaKey[] = ['Gemstones', 'Diamonds', 'Jewelry', 'Bespoke', 'Make Your Own', 'Gifts'];

export function Header() {
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [activeMega, setActiveMega] = useState<MegaKey | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setActiveMega(null);
    setMobileMenuOpen(false);
  }

  const {
    user,
    currency,
    setCurrency,
    bag,
    wishlist,
    setActiveModal,
  } = useStore();

  const bagCount = bag.reduce((sum, i) => sum + i.qty, 0);

  return (
    <header
      className="sticky top-0 z-40 bg-light-surface-container-lowest/95 backdrop-blur-md border-b border-light-outline-variant"
      onMouseLeave={() => setActiveMega(null)}
    >
      {/* Top Bar */}
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Mark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 -ml-2 text-light-on-surface hover:text-light-primary transition-colors"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          >
            <Gem className="w-5 h-5 text-light-primary group-hover:text-light-secondary transition-colors" />
            <span className="font-display text-2xl tracking-[0.14em] uppercase text-light-on-surface font-medium">
              Zambial
            </span>
          </Link>
        </div>

        {/* Zone 2: 6-Tab Luxury Mega Navigation */}
        <nav
          aria-label="Primary Atelier Navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_TABS.map((tab) => {
            const isOpen = activeMega === tab;
            const href =
              tab === 'Make Your Own'
                ? '/builder'
                : tab === 'Diamonds'
                  ? '/diamond/basic-search'
                  : tab === 'Jewelry'
                    ? '/jewelry'
                    : tab === 'Bespoke'
                      ? '/appointments'
                      : '/all/basic-search';
            return (
              <div
                key={tab}
                onMouseEnter={() => setActiveMega(tab)}
                className="relative py-5"
              >
                <Link
                  href={href}
                  onClick={() => setActiveMega(null)}
                  className={`inline-flex items-center gap-1 text-[13px] tracking-[0.06em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                    isOpen
                      ? 'text-light-primary font-semibold'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {tab}
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-light-primary' : 'opacity-60'
                    }`}
                  />
                </Link>
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Utility & Primary Concierge Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <div className="hidden sm:block">
            <label htmlFor="header-currency" className="sr-only">
              Select Currency
            </label>
            <select
              id="header-currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="text-xs font-mono bg-transparent border border-light-outline-variant px-2 py-1.5 text-light-on-surface focus:outline-none focus:border-light-primary cursor-pointer"
            >
              <option value="USD">USD $</option>
              <option value="EUR">EUR €</option>
              <option value="GBP">GBP £</option>
              <option value="CAD">CAD $</option>
            </select>
          </div>

          <button
            type="button"
            onClick={() => setActiveModal('search')}
            aria-label="Search certified gemstones"
            className="p-2 text-light-on-surface-variant hover:text-light-primary transition-colors"
          >
            <Search className="w-[18px] h-[18px]" />
          </button>

          <button
            type="button"
            onClick={() => setActiveModal('wishlist')}
            aria-label="Open saved shortlist"
            className="relative p-2 text-light-on-surface-variant hover:text-light-primary transition-colors"
          >
            <Heart className="w-[18px] h-[18px]" />
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-0.5 min-w-[16px] h-4 px-1 flex items-center justify-center bg-light-secondary text-light-on-secondary text-[10px] font-mono tabular-nums">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveModal('account')}
            aria-label="Open client vault account"
            className="inline-flex items-center gap-1.5 p-1.5 text-light-on-surface-variant hover:text-light-primary transition-colors"
          >
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.displayName || 'Collector profile'}
                referrerPolicy="no-referrer"
                className="w-6 h-6 rounded-full object-cover border border-light-secondary"
              />
            ) : (
              <UserIcon className="w-[18px] h-[18px]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveModal('bag')}
            aria-label="Open Atelier Bag"
            className="relative p-2 text-light-on-surface-variant hover:text-light-primary transition-colors"
          >
            <ShoppingBag className="w-[18px] h-[18px]" />
            {bagCount > 0 && (
              <span className="absolute top-1 right-0.5 min-w-[16px] h-4 px-1 flex items-center justify-center bg-light-primary text-light-on-primary text-[10px] font-mono tabular-nums">
                {bagCount}
              </span>
            )}
          </button>

          <Link
            href="/appointments"
            className="hidden xl:inline-flex items-center gap-1.5 ml-1 px-4 py-2 bg-light-primary text-light-on-primary text-xs tracking-[0.08em] uppercase whitespace-nowrap shrink-0 hover:bg-light-primary-container transition-colors"
          >
            <Calendar className="w-3.5 h-3.5" />
            Book Viewing
          </Link>
        </div>
      </div>

      {/* Desktop Mega Menu Drawer */}
      {activeMega && (
        <div className="hidden lg:block absolute left-0 right-0 top-full bg-light-surface-container-lowest border-b border-light-outline-variant shadow-xl">
          <div className="max-w-[1280px] mx-auto px-8 py-8 grid grid-cols-12 gap-8 items-start">
            <div className="col-span-7 grid grid-cols-2 gap-8">
              {MEGA_MENUS[activeMega].columns.map((col) => (
                <div key={col.heading}>
                  <h3 className="text-[11px] font-mono uppercase tracking-[0.15em] text-light-secondary mb-3 pb-2 border-b border-light-outline-variant">
                    {col.heading}
                  </h3>
                  <ul className="space-y-2.5">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          onClick={() => setActiveMega(null)}
                          className="text-sm text-light-on-surface hover:text-light-primary transition-colors block"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <Link
              href={MEGA_MENUS[activeMega].featureHref}
              onClick={() => setActiveMega(null)}
              className="col-span-5 group grid grid-cols-12 bg-light-surface-container-low border border-light-outline-variant overflow-hidden hover:border-light-primary transition-colors"
            >
              <div className="col-span-5 relative aspect-[4/3] bg-dark-surface-container-lowest overflow-hidden">
                <img
                  src={MEGA_MENUS[activeMega].img}
                  alt={MEGA_MENUS[activeMega].featureTitle}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="col-span-7 p-5 flex flex-col justify-center">
                <span className="text-[11px] font-mono uppercase tracking-wider text-light-secondary mb-1 inline-flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Spotlight
                </span>
                <p className="font-display text-lg text-light-on-surface mb-1">
                  {MEGA_MENUS[activeMega].featureTitle}
                </p>
                <p className="text-xs text-light-on-surface-variant leading-relaxed">
                  {MEGA_MENUS[activeMega].featureSubtitle}
                </p>
              </div>
            </Link>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-5 py-6 space-y-5 max-h-[82vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/builder"
              className="px-4 py-3 bg-light-primary text-light-on-primary text-xs tracking-wider uppercase text-center"
            >
              Make Your Own
            </Link>
            <Link
              href="/appointments"
              className="px-4 py-3 border border-light-primary text-light-primary text-xs tracking-wider uppercase text-center"
            >
              Book Viewing
            </Link>
          </div>

          <div className="space-y-4 divide-y divide-light-outline-variant">
            {NAV_TABS.map((tab) => (
              <div key={tab} className="pt-3 first:pt-0">
                <p className="text-xs font-mono uppercase tracking-[0.14em] text-light-secondary mb-2">
                  {tab}
                </p>
                <div className="grid grid-cols-1 gap-1.5 pl-1">
                  {MEGA_MENUS[tab].columns.flatMap((c) => c.links).map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="text-sm py-1 text-light-on-surface hover:text-light-primary"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between">
            <span className="text-xs text-light-on-surface-variant">Currency</span>
            <select
              aria-label="Mobile currency selector"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="text-xs font-mono border border-light-outline-variant px-2.5 py-1.5 bg-light-surface"
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="CAD">CAD ($)</option>
            </select>
          </div>
        </div>
      )}
    </header>
  );
}
