'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Calendar,
  ChevronDown,
  ChevronRight,
  Circle,
  Compass,
  Droplet,
  Gem,
  Globe,
  Headphones,
  Heart,
  Hexagon,
  Link2,
  Menu,
  Palette,
  Search,
  ShoppingBag,
  Sparkles,
  Square,
  Triangle,
  User,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { IMAGES, resolveImage } from '@/lib/images';
import { type CurrencyCode, useStore } from './StoreContext';

type MenuKey = 'bridal' | 'gemstones' | 'jewelry' | 'diamonds' | 'bespoke' | 'gifts' | null;

const BRIDAL_TABS = [
  {
    key: 'engagement-rings',
    label: 'Engagement Rings',
    cards: [
      { title: 'Natural Diamonds', img: IMAGES.menu_eng_natural_diamond, href: '/catalog?type=Diamond' },
      { title: 'Lab-Grown Diamonds', img: IMAGES.menu_eng_lab_diamond, href: '/catalog?type=Diamond' },
      { title: 'Moissanite Rings', img: IMAGES.menu_eng_moissanite, href: '/catalog?type=Diamond' },
      { title: 'Begin a Bespoke Ring', img: IMAGES.menu_eng_bespoke_ring, href: '/#bespoke' },
    ],
    footerText: 'Natural diamonds, lab-grown diamonds and considered bridal design.',
    ctaLabel: 'Explore Engagement & Bridal →',
    ctaHref: '/catalog?type=Diamond',
  },
  {
    key: 'gemstone-rings',
    label: 'Gemstone Rings',
    cards: [
      { title: 'Ruby Rings', img: IMAGES.menu_gem_ruby_ring, href: '/catalog?type=Ruby' },
      { title: 'Sapphire Rings', img: IMAGES.menu_gem_sapphire_ring, href: '/catalog?type=Sapphire' },
      { title: 'Emerald Rings', img: IMAGES.menu_gem_emerald_ring, href: '/catalog?type=Emerald' },
      { title: 'Aquamarine Rings', img: IMAGES.menu_gem_aquamarine_ring, href: '/catalog?type=Aquamarine' },
      { title: 'Imperial Topaz', img: IMAGES.menu_gem_topaz_ring, href: '/catalog?type=Padparadscha' },
      { title: 'Tanzanite Rings', img: IMAGES.menu_gem_tanzanite_ring, href: '/catalog?type=Tanzanite' },
    ],
    footerText: 'Natural colour, selected for character and presence.',
    ctaLabel: 'Explore Gemstone Engagement Rings →',
    ctaHref: '/catalog',
  },
  {
    key: 'wedding-bands',
    label: 'Wedding Bands',
    cards: [
      { title: 'Women Wedding Bands', img: IMAGES.menu_band_women, href: '/catalog' },
      { title: "Men's Wedding Bands", img: IMAGES.menu_band_men, href: '/catalog' },
      { title: 'Couples Wedding Bands', img: IMAGES.menu_band_couples, href: '/catalog' },
      { title: 'Eternity Rings', img: IMAGES.menu_band_eternity, href: '/catalog' },
      { title: 'Gemstone Bands', img: IMAGES.menu_band_gemstone, href: '/catalog' },
    ],
    footerText: 'Bands created for the years that follow the promise.',
    ctaLabel: 'Explore Wedding Bands →',
    ctaHref: '/catalog',
  },
  {
    key: 'difference',
    label: 'The Zambial Difference',
    cards: [
      { title: 'Engagement & Bridal', img: IMAGES.menu_diff_engagement, href: '/#bespoke' },
      { title: 'Bridal Guides', img: IMAGES.menu_diff_bridal, href: '/#journal' },
      { title: 'Craftsmanship', img: IMAGES.bespoke_ring_craft, href: '/#bespoke' },
      { title: 'Diamond Guides', img: IMAGES.menu_diff_diamond_guide, href: '/#diamonds-by-shape' },
      { title: 'The Three-Star Promise', img: IMAGES.menu_diff_promise, href: '/appointments' },
      { title: 'Begin Commission', img: IMAGES.menu_diff_commission, href: '/appointments' },
    ],
    footerText: 'Handpicked. Handcrafted. Heartfelt.',
    ctaLabel: 'Begin a Private Conversation →',
    ctaHref: '/appointments',
  },
];

const JEWELRY_CATEGORIES: Record<
  string,
  {
    label: string;
    img: string;
    cols: { heading: string; links: { label: string; href: string; img: string }[] }[];
  }
> = {
  rings: {
    label: 'Rings',
    img: IMAGES.menu_gem_sapphire_ring,
    cols: [
      {
        heading: 'Shop By Gemstone',
        links: [
          { label: 'Ruby Rings', href: '/catalog?type=Ruby', img: IMAGES.menu_gem_ruby_ring },
          { label: 'Sapphire Rings', href: '/catalog?type=Sapphire', img: IMAGES.menu_gem_sapphire_ring },
          { label: 'Emerald Rings', href: '/catalog?type=Emerald', img: IMAGES.menu_gem_emerald_ring },
          { label: 'Paraiba Rings', href: '/catalog?type=Paraiba', img: IMAGES.gem_paraiba_pear },
          { label: 'Aquamarine Rings', href: '/catalog?type=Aquamarine', img: IMAGES.menu_gem_aquamarine_ring },
          { label: 'Tanzanite Rings', href: '/catalog?type=Tanzanite', img: IMAGES.menu_gem_tanzanite_ring },
        ],
      },
      {
        heading: 'Shop By Style',
        links: [
          { label: 'Solitaire Rings', href: '/catalog?shape=Oval', img: IMAGES.diamond_oval_solitaire_ring },
          { label: 'Three-Stone Rings', href: '/#bespoke', img: IMAGES.bespoke_emerald_ring },
          { label: 'Halo Engagement', href: '/catalog', img: IMAGES.menu_eng_natural_diamond },
          { label: 'Eternity Bands', href: '/catalog', img: IMAGES.menu_band_eternity },
          { label: "Men's Signet & Bands", href: '/catalog', img: IMAGES.menu_band_men },
        ],
      },
    ],
  },
  earrings: {
    label: 'Earrings',
    img: IMAGES.menu_diamond_earrings,
    cols: [
      {
        heading: 'Gemstone Drops & Studs',
        links: [
          { label: 'Sapphire Studs', href: '/catalog?type=Sapphire', img: IMAGES.menu_gem_sapphire_ring },
          { label: 'Emerald Drops', href: '/catalog?type=Emerald', img: IMAGES.menu_gem_emerald_ring },
          { label: 'Ruby Halo Studs', href: '/catalog?type=Ruby', img: IMAGES.menu_gem_ruby_ring },
          { label: 'Diamond Earrings', href: '/catalog?type=Diamond', img: IMAGES.menu_diamond_earrings },
        ],
      },
      {
        heading: 'Precious Metals',
        links: [
          { label: 'Platinum 950 Studs', href: '/catalog', img: IMAGES.menu_diamond_earrings },
          { label: '18K Yellow Gold Drops', href: '/catalog', img: IMAGES.bespoke_ruby_ring },
        ],
      },
    ],
  },
  pendants: {
    label: 'Necklaces & Pendants',
    img: IMAGES.menu_diamond_pendant,
    cols: [
      {
        heading: 'Shop By Gemstone',
        links: [
          { label: 'Emerald Pendants', href: '/catalog?type=Emerald', img: IMAGES.menu_gem_emerald_ring },
          { label: 'Sapphire Pendants', href: '/catalog?type=Sapphire', img: IMAGES.menu_gem_sapphire_ring },
          { label: 'Aquamarine Pendants', href: '/catalog?type=Aquamarine', img: IMAGES.menu_gem_aquamarine_ring },
          { label: 'Natural Diamond Pendants', href: '/catalog?type=Diamond', img: IMAGES.menu_diamond_pendant },
        ],
      },
      {
        heading: 'Shop By Style',
        links: [
          { label: 'Solitaire Pendants', href: '/catalog', img: IMAGES.menu_diamond_pendant },
          { label: 'Three Stone Pendants', href: '/#bespoke', img: IMAGES.menu_diamond_pendant },
          { label: 'Tennis Necklaces', href: '/catalog', img: IMAGES.menu_diamond_bracelet },
        ],
      },
    ],
  },
  bracelets: {
    label: 'Bracelets',
    img: IMAGES.menu_diamond_bracelet,
    cols: [
      {
        heading: 'Gemstone Bracelets',
        links: [
          { label: 'Sapphire Tennis Bracelets', href: '/catalog?type=Sapphire', img: IMAGES.menu_diamond_bracelet },
          { label: 'Emerald Line Bracelets', href: '/catalog?type=Emerald', img: IMAGES.menu_band_gemstone },
          { label: 'Ruby & Diamond Bracelets', href: '/catalog?type=Ruby', img: IMAGES.menu_band_gemstone },
        ],
      },
      {
        heading: 'Fine Styles',
        links: [
          { label: 'Diamond Tennis Bracelets', href: '/catalog?type=Diamond', img: IMAGES.menu_diamond_bracelet },
          { label: 'Bespoke Cuff Commissions', href: '/appointments', img: IMAGES.bespoke_ring_craft },
        ],
      },
    ],
  },
};

const BESPOKE_CATEGORIES: Record<
  string,
  {
    label: string;
    img: string;
    heading: string;
    desc: string;
    links: { label: string; href: string; img: string; title: string }[];
  }
> = {
  design: {
    label: 'Start a Bespoke Design',
    img: IMAGES.bespoke_ring_craft,
    heading: 'Commission Atelier',
    desc: 'Collaborate directly with our New York bench jewelers from wax model to heirloom hand-engraving.',
    links: [
      { label: 'Custom Three-Stone Rings', href: '/#bespoke', img: IMAGES.bespoke_emerald_ring, title: 'Custom Three-Stone Ring' },
      { label: 'Hand-Forged Cathedral Solitaires', href: '/#bespoke', img: IMAGES.bespoke_ruby_ring, title: 'Cathedral Solitaire' },
      { label: 'Split-Shank Diamond Halos', href: '/#bespoke', img: IMAGES.menu_eng_bespoke_ring, title: 'Split-Shank Diamond Halo' },
      { label: 'Book CAD & Wax Review', href: '/appointments', img: IMAGES.appointments_studio_display, title: 'Atelier CAD Studio' },
    ],
  },
  sourcing: {
    label: 'Curate Your Loose Gem',
    img: IMAGES.emerald_showcase,
    heading: 'Direct Vault Sourcing',
    desc: 'Request private parcels of unheated Burmese rubies, Ceylon sapphires, and Zambian emeralds.',
    links: [
      { label: 'Explore 14,000+ Loose Gems', href: '/catalog', img: IMAGES.gem_emerald_cushion, title: 'Certified Loose Gems' },
      { label: 'Matched Collector Pairs', href: '/catalog', img: IMAGES.gem_blue_sapphire, title: 'Calibrated Stone Pairs' },
      { label: 'Request Mine-Direct Sourcing', href: '/appointments', img: IMAGES.emerald_showcase, title: 'Private Vault Parcel' },
    ],
  },
  craft: {
    label: 'Atelier Craftsmanship',
    img: IMAGES.bespoke_emerald_lady,
    heading: 'Haute Joaillerie Standards',
    desc: 'Every mounting is cast in recycled Platinum 950 or 18K gold and set under 40× stereo magnification.',
    links: [
      { label: 'Platinum 950 vs 18K Gold', href: '/#journal', img: IMAGES.menu_band_eternity, title: 'Precious Metal Guide' },
      { label: 'Prong Engineering for Emeralds', href: '/#journal', img: IMAGES.bespoke_emerald_ring, title: 'Corner-Cap Prongs' },
      { label: 'Lifetime Atelier Care & Polish', href: '/appointments', img: IMAGES.menu_diff_promise, title: 'Lifetime Craftsmanship Guarantee' },
    ],
  },
};

const GIFTS_CATEGORIES: Record<
  string,
  {
    label: string;
    img: string;
    title: string;
    sub: string;
    links: { label: string; href: string; img: string; title: string }[];
  }
> = {
  curated: {
    label: 'Curated Gift Picks',
    img: IMAGES.menu_gem_ruby_ring,
    title: 'The Holiday Gift Guide',
    sub: 'Curated fine jewelry gifts ready for insured delivery',
    links: [
      { label: 'Ready-to-Ship Solitaires', href: '/catalog', img: IMAGES.menu_gem_ruby_ring, title: 'Ready-to-Ship Solitaire' },
      { label: 'Diamond Tennis Bracelets', href: '/catalog?type=Diamond', img: IMAGES.menu_diamond_bracelet, title: 'Tennis Bracelet' },
      { label: 'Color Gemstone Studs', href: '/catalog', img: IMAGES.menu_diamond_earrings, title: 'Color Gem Studs' },
      { label: 'Heirloom Pendants', href: '/catalog', img: IMAGES.menu_diamond_pendant, title: 'Heirloom Pendant' },
    ],
  },
  occasion: {
    label: 'Gifts by Occasion',
    img: IMAGES.menu_band_eternity,
    title: 'Milestone & Anniversary Editions',
    sub: 'Handpicked gemstones marking enduring chapters',
    links: [
      { label: 'Anniversary Eternity Bands', href: '/catalog', img: IMAGES.menu_band_eternity, title: 'Anniversary Bands' },
      { label: 'Push Present Sapphires', href: '/catalog?type=Sapphire', img: IMAGES.menu_gem_sapphire_ring, title: 'Push Present Sapphire' },
      { label: 'Milestone Emerald Rings', href: '/catalog?type=Emerald', img: IMAGES.bespoke_emerald_ring, title: 'Milestone Emerald' },
      { label: 'Private Gift Consultation', href: '/appointments', img: IMAGES.appointments_studio_display, title: 'Private Consultation' },
    ],
  },
  birthstones: {
    label: 'Birthstones by Month',
    img: IMAGES.menu_gem_emerald_ring,
    title: 'Birthstone Color Index',
    sub: 'Certified natural stones sorted by birth month',
    links: [
      { label: 'May — Emerald', href: '/catalog?type=Emerald', img: IMAGES.menu_gem_emerald_ring, title: 'May - Emerald' },
      { label: 'July — Ruby', href: '/catalog?type=Ruby', img: IMAGES.menu_gem_ruby_ring, title: 'July - Ruby' },
      { label: 'September — Sapphire', href: '/catalog?type=Sapphire', img: IMAGES.menu_gem_sapphire_ring, title: 'September - Sapphire' },
      { label: 'March — Aquamarine', href: '/catalog?type=Aquamarine', img: IMAGES.menu_gem_aquamarine_ring, title: 'March - Aquamarine' },
      { label: 'August — Peridot', href: '/catalog?type=Peridot', img: IMAGES.gem_peridot_upload, title: 'August - Peridot' },
      { label: 'December — Tanzanite', href: '/catalog?type=Tanzanite', img: IMAGES.menu_gem_tanzanite_ring, title: 'December - Tanzanite' },
    ],
  },
};

export function Header() {
  const pathname = usePathname();
  const {
    currency,
    setCurrency,
    cartCount,
    wishlist,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsSearchOpen,
    setIsAccountOpen,
  } = useStore();

  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [bridalTab, setBridalTab] = useState(0);
  const [jewelryCat, setJewelryCat] = useState('rings');
  const [bespokeCat, setBespokeCat] = useState('design');
  const [giftsCat, setGiftsCat] = useState('curated');
  const [previewImg, setPreviewImg] = useState<string>(IMAGES.menu_gem_emerald_ring);
  const [previewTitle, setPreviewTitle] = useState<string>('Zambial Atelier Curated');
  const [currencyMenuOpen, setCurrencyMenuOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const navWrapRef = useRef<HTMLDivElement>(null);
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpenMenu(null);
    setMobileNavOpen(false);
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setCurrencyMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavEnter = (key: MenuKey) => {
    setOpenMenu(key);
    if (key === 'gemstones') {
      setPreviewImg(IMAGES.menu_gem_emerald_ring);
      setPreviewTitle('Emerald & Rare Corundum');
    } else if (key === 'jewelry') {
      setPreviewImg(JEWELRY_CATEGORIES[jewelryCat].img);
      setPreviewTitle(JEWELRY_CATEGORIES[jewelryCat].label);
    } else if (key === 'bespoke') {
      setPreviewImg(BESPOKE_CATEGORIES[bespokeCat].img);
      setPreviewTitle(BESPOKE_CATEGORIES[bespokeCat].heading);
    } else if (key === 'gifts') {
      setPreviewImg(GIFTS_CATEGORIES[giftsCat].img);
      setPreviewTitle(GIFTS_CATEGORIES[giftsCat].title);
    }
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-light-primary text-light-on-primary py-gutter-sm px-page-margin">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-gutter-md">
          <span className="font-body text-label-sm uppercase tracking-wider">
            Complimentary Insured Worldwide Delivery · GIA &amp; IGI Certified
          </span>
          <div className="flex items-center gap-gutter-lg">
            <span className="hidden sm:inline font-body text-label-sm">
              Speak with a Gemologist: +1 (212) 575-1672
            </span>
            <Link
              href="/appointments"
              className="font-body text-label-sm uppercase tracking-wider underline underline-offset-4 hover:text-light-inverse-primary transition-colors"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        ref={navWrapRef}
        onMouseLeave={() => {
          setOpenMenu(null);
          setCurrencyMenuOpen(false);
        }}
        className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-page-margin">
          {/* Top Row */}
          <div className="grid grid-cols-3 items-center py-gutter-md">
            <div className="flex items-center gap-gutter-lg">
              <button
                type="button"
                aria-label="Open mobile menu"
                onClick={() => setMobileNavOpen(true)}
                className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-sm text-light-on-surface hover:bg-light-surface-container"
              >
                <Menu className="w-5 h-5" />
              </button>
              <Link
                href="/appointments"
                className={`hidden md:inline-block font-body text-label-sm uppercase tracking-wider whitespace-nowrap transition-colors ${
                  pathname === '/appointments'
                    ? 'text-light-primary font-semibold'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                Appointments
              </Link>
              <Link
                href="/#journal"
                className="hidden md:inline-block font-body text-label-sm text-light-on-surface-variant hover:text-light-primary uppercase tracking-wider whitespace-nowrap transition-colors"
              >
                The Journal
              </Link>
            </div>

            <div className="flex items-center justify-center">
              <Link href="/" className="inline-flex items-center justify-center">
                <img
                  src={IMAGES.zambial_logo}
                  alt="Zambial Emeralds — Haute Joaillerie"
                  referrerPolicy="no-referrer"
                  className="h-10 md:h-12 w-auto object-contain"
                />
              </Link>
            </div>

            <div className="flex items-center justify-end gap-1 sm:gap-gutter-sm">
              {/* Currency Selector */}
              <div className="relative hidden sm:block">
                <button
                  type="button"
                  onClick={() => setCurrencyMenuOpen((v) => !v)}
                  aria-label="Currency and Region"
                  className="inline-flex items-center gap-1 px-gutter-sm py-1 rounded-sm text-light-on-surface hover:bg-light-surface-container transition-colors"
                >
                  <Globe className="w-4 h-4 text-light-secondary" />
                  <span className="font-body text-label-sm uppercase">{currency}</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
                {currencyMenuOpen && (
                  <div className="absolute right-0 mt-1 w-28 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm shadow-lg py-1 z-50">
                    {(['USD', 'EUR', 'GBP', 'CAD'] as CurrencyCode[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => {
                          setCurrency(code);
                          setCurrencyMenuOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 font-body text-label-sm flex items-center justify-between hover:bg-light-surface-container ${
                          currency === code
                            ? 'text-light-primary font-bold bg-light-surface-container-low'
                            : 'text-light-on-surface'
                        }`}
                      >
                        <span>{code}</span>
                        {currency === code && <span className="w-1.5 h-1.5 rounded-full bg-light-secondary" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                aria-label="Search gemstones"
                onClick={() => setIsSearchOpen(true)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full text-light-on-surface hover:bg-light-surface-container transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>

              <button
                type="button"
                aria-label="Account"
                onClick={() => setIsAccountOpen(true)}
                className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full text-light-on-surface hover:bg-light-surface-container transition-colors"
              >
                <User className="w-4 h-4" />
              </button>

              <button
                type="button"
                aria-label="Wishlist and Compare"
                onClick={() => setIsWishlistOpen(true)}
                className="relative inline-flex items-center justify-center w-9 h-9 rounded-full text-light-on-surface hover:bg-light-surface-container transition-colors"
              >
                <Heart className="w-4 h-4" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-light-secondary text-light-on-secondary text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {wishlist.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                aria-label="Shopping Bag"
                onClick={() => setIsCartOpen(true)}
                className="inline-flex items-center gap-gutter-xs px-gutter-sm py-1 rounded-full text-light-on-surface hover:bg-light-surface-container transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="font-body text-label-md tabular-nums">{cartCount}</span>
              </button>
            </div>
          </div>

          {/* Bottom Row: Desktop Mega Menu Bar */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex relative items-center justify-center gap-gutter-xl py-gutter-sm border-t border-light-outline-variant"
          >
            {(
              [
                { key: 'bridal', label: 'Engagement & Bridal', href: '/catalog?type=Diamond' },
                { key: 'gemstones', label: 'Gemstones', href: '/catalog' },
                { key: 'jewelry', label: 'Jewelry', href: '/catalog' },
                { key: 'diamonds', label: 'Diamonds', href: '/catalog?type=Diamond' },
                { key: 'bespoke', label: 'Bespoke', href: '/#bespoke' },
                { key: 'gifts', label: 'Gifts', href: '/#birthstones' },
              ] as const
            ).map((item) => {
              const active = openMenu === item.key;
              return (
                <div
                  key={item.key}
                  onMouseEnter={() => handleNavEnter(item.key)}
                  className="static"
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpenMenu(null)}
                    className={`inline-flex items-center gap-1 font-body text-label-sm uppercase tracking-wider whitespace-nowrap pb-1 border-b-2 transition-colors ${
                      active
                        ? 'text-light-primary border-light-secondary'
                        : 'text-light-on-surface border-transparent hover:text-light-primary hover:border-light-secondary'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${active ? 'rotate-180' : ''}`}
                    />
                  </Link>
                </div>
              );
            })}
          </nav>
        </div>

        {/* Mega Menu Dropdown Panel */}
        <AnimatePresence>
          {openMenu && (
            <motion.div
              key={openMenu}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="hidden lg:block absolute left-0 right-0 top-full bg-light-surface-container-lowest border-b border-light-outline-variant shadow-xl z-50"
            >
              {/* 1. Engagement & Bridal 4-Tab Panel */}
              {openMenu === 'bridal' && (
                <div className="max-w-6xl mx-auto px-page-margin pt-gutter-lg pb-gutter-xl">
                  <div className="flex items-center justify-center gap-gutter-xl border-b border-light-outline-variant pb-gutter-md mb-gutter-lg">
                    {BRIDAL_TABS.map((t, idx) => (
                      <button
                        key={t.key}
                        type="button"
                        onMouseEnter={() => setBridalTab(idx)}
                        onClick={() => setBridalTab(idx)}
                        className={`font-display text-title-lg pb-1 border-b-2 transition-colors ${
                          bridalTab === idx
                            ? 'text-light-primary border-light-secondary font-medium'
                            : 'text-light-on-surface-variant border-transparent hover:text-light-primary'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-6 gap-gutter-md justify-items-center">
                    {BRIDAL_TABS[bridalTab].cards.map((card) => (
                      <Link
                        key={card.title}
                        href={card.href}
                        onClick={() => setOpenMenu(null)}
                        className="group flex flex-col items-center text-center gap-gutter-sm w-full"
                      >
                        <div className="w-full h-24 rounded-sm overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
                          <img
                            src={resolveImage(card.img)}
                            alt={card.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <span className="font-body text-label-md text-light-on-surface group-hover:text-light-primary">
                          {card.title}
                        </span>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-gutter-lg pt-gutter-md border-t border-light-outline-variant flex items-center justify-between">
                    <span className="font-display italic text-title-md text-light-on-surface-variant">
                      {BRIDAL_TABS[bridalTab].footerText}
                    </span>
                    <Link
                      href={BRIDAL_TABS[bridalTab].ctaHref}
                      onClick={() => setOpenMenu(null)}
                      className="font-body text-label-md text-light-primary uppercase tracking-wider hover:text-light-secondary transition-colors"
                    >
                      {BRIDAL_TABS[bridalTab].ctaLabel}
                    </Link>
                  </div>
                </div>
              )}

              {/* 2. Gemstones Mega Menu */}
              {openMenu === 'gemstones' && (
                <div className="max-w-7xl mx-auto px-page-margin py-gutter-xl grid grid-cols-12 gap-gutter-lg">
                  <div className="col-span-3 flex flex-col gap-gutter-xs">
                    <p className="font-body text-label-sm text-light-on-surface uppercase tracking-wider mb-gutter-xs">
                      Gemstone Type
                    </p>
                    <div className="grid grid-cols-2 gap-x-gutter-md gap-y-1">
                      {[
                        { name: 'Ruby', img: IMAGES.menu_gem_ruby_ring },
                        { name: 'Sapphire', img: IMAGES.menu_gem_sapphire_ring },
                        { name: 'Emerald', img: IMAGES.menu_gem_emerald_ring },
                        { name: 'Paraiba', img: IMAGES.gem_paraiba_pear },
                        { name: 'Aquamarine', img: IMAGES.menu_gem_aquamarine_ring },
                        { name: 'Padparadscha', img: IMAGES.gem_padparadscha_oval },
                        { name: 'Tanzanite', img: IMAGES.menu_gem_tanzanite_ring },
                        { name: 'Peridot', img: IMAGES.gem_peridot_upload },
                      ].map((g) => (
                        <Link
                          key={g.name}
                          href={`/catalog?type=${encodeURIComponent(g.name)}`}
                          onClick={() => setOpenMenu(null)}
                          onMouseEnter={() => {
                            setPreviewImg(g.img);
                            setPreviewTitle(`${g.name} Loose Stones`);
                          }}
                          className="flex items-center gap-1.5 font-body text-body-md text-light-on-surface-variant hover:text-light-primary py-0.5"
                        >
                          <Gem className="w-3.5 h-3.5 text-light-secondary shrink-0" />
                          <span>{g.name}</span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-3 flex flex-col gap-gutter-xs border-l border-light-outline-variant pl-gutter-lg">
                    <p className="font-body text-label-sm text-light-on-surface uppercase tracking-wider mb-gutter-xs">
                      Shop By Shape
                    </p>
                    <div className="grid grid-cols-2 gap-x-gutter-md gap-y-1">
                      {[
                        { label: 'Round', Icon: Circle },
                        { label: 'Oval', Icon: Sparkles },
                        { label: 'Emerald', Icon: Hexagon },
                        { label: 'Pear', Icon: Droplet },
                        { label: 'Cushion', Icon: Square },
                        { label: 'Radiant', Icon: Square },
                        { label: 'Marquise', Icon: Triangle },
                        { label: 'Asscher', Icon: Square },
                      ].map(({ label, Icon }) => (
                        <Link
                          key={label}
                          href={`/catalog?shape=${encodeURIComponent(label)}`}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-center gap-1.5 font-body text-body-md text-light-on-surface-variant hover:text-light-primary py-0.5"
                        >
                          <Icon className="w-3.5 h-3.5 text-light-on-surface-variant shrink-0" />
                          <span>{label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-3 flex flex-col gap-gutter-xs border-l border-light-outline-variant pl-gutter-lg">
                    <p className="font-body text-label-sm text-light-on-surface uppercase tracking-wider mb-gutter-xs">
                      Certification &amp; Month
                    </p>
                    <div className="flex flex-col gap-1">
                      {[
                        { label: 'GIA Certified', href: '/catalog?cert=GIA' },
                        { label: 'AGL Origin Reports', href: '/catalog?cert=AGL' },
                        { label: 'IGI Certified', href: '/catalog?cert=IGI' },
                        { label: 'May — Emerald', href: '/catalog?type=Emerald' },
                        { label: 'July — Ruby', href: '/catalog?type=Ruby' },
                        { label: 'September — Sapphire', href: '/catalog?type=Sapphire' },
                      ].map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-center gap-1.5 font-body text-body-md text-light-on-surface-variant hover:text-light-primary py-0.5"
                        >
                          <Palette className="w-3.5 h-3.5 text-light-secondary shrink-0" />
                          <span>{item.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-3 flex flex-col gap-gutter-sm border-l border-light-outline-variant pl-gutter-lg">
                    <div className="w-full h-44 overflow-hidden rounded-sm bg-light-surface-container">
                      <img
                        src={resolveImage(previewImg)}
                        alt={previewTitle}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="font-display text-title-md text-light-on-surface">{previewTitle}</p>
                    <Link
                      href="/catalog"
                      onClick={() => setOpenMenu(null)}
                      className="font-body text-label-sm text-light-secondary uppercase tracking-wider hover:underline"
                    >
                      View Full Loose Catalog →
                    </Link>
                  </div>
                </div>
              )}

              {/* 3. Jewelry Left-Rail Mega Menu */}
              {openMenu === 'jewelry' && (
                <div className="max-w-7xl mx-auto px-page-margin py-gutter-xl grid grid-cols-12 gap-gutter-lg items-start">
                  <div className="col-span-3 flex flex-col border-r border-light-outline-variant pr-gutter-md">
                    {Object.entries(JEWELRY_CATEGORIES).map(([key, cat]) => (
                      <button
                        key={key}
                        type="button"
                        onMouseEnter={() => {
                          setJewelryCat(key);
                          setPreviewImg(cat.img);
                          setPreviewTitle(cat.label);
                        }}
                        onClick={() => setJewelryCat(key)}
                        className={`w-full text-left flex items-center justify-between px-gutter-md py-gutter-sm rounded-sm font-body text-body-md transition-colors ${
                          jewelryCat === key
                            ? 'bg-light-surface-variant text-light-primary font-bold'
                            : 'text-light-on-surface hover:bg-light-surface-container'
                        }`}
                      >
                        <span className="flex items-center gap-gutter-sm">
                          <Link2 className="w-4 h-4 text-light-secondary" />
                          <span>{cat.label}</span>
                        </span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    ))}
                  </div>
                  <div className="col-span-6 grid grid-cols-2 gap-gutter-lg">
                    {JEWELRY_CATEGORIES[jewelryCat].cols.map((col) => (
                      <div key={col.heading} className="flex flex-col gap-gutter-xs">
                        <p className="font-body text-label-sm text-light-on-surface uppercase tracking-wider mb-gutter-xs">
                          {col.heading}
                        </p>
                        {col.links.map((lnk) => (
                          <Link
                            key={lnk.label}
                            href={lnk.href}
                            onClick={() => setOpenMenu(null)}
                            onMouseEnter={() => {
                              setPreviewImg(lnk.img);
                              setPreviewTitle(lnk.label);
                            }}
                            className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary py-0.5"
                          >
                            {lnk.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                  <div className="col-span-3 flex flex-col gap-gutter-sm border-l border-light-outline-variant pl-gutter-lg">
                    <div className="w-full h-44 overflow-hidden rounded-sm bg-light-surface-container">
                      <img
                        src={resolveImage(previewImg)}
                        alt={previewTitle}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="font-display text-title-md text-light-on-surface">{previewTitle}</p>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      Handcrafted in 18K gold or platinum
                    </span>
                  </div>
                </div>
              )}

              {/* 4. Diamonds Mega Menu */}
              {openMenu === 'diamonds' && (
                <div className="max-w-7xl mx-auto px-page-margin py-gutter-xl grid grid-cols-12 gap-gutter-lg items-start">
                  <div className="col-span-9 grid grid-cols-4 gap-gutter-lg">
                    <div className="flex flex-col gap-gutter-xs">
                      <p className="font-body text-label-sm text-light-on-surface uppercase tracking-wider mb-gutter-xs">
                        Shop By Shape
                      </p>
                      {['Oval', 'Round', 'Cushion', 'Emerald', 'Pear', 'Radiant'].map((s) => (
                        <Link
                          key={s}
                          href={`/catalog?shape=${s}`}
                          onClick={() => setOpenMenu(null)}
                          className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary py-0.5"
                        >
                          {s} Cut
                        </Link>
                      ))}
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <p className="font-body text-label-sm text-light-on-surface uppercase tracking-wider mb-gutter-xs">
                        By Origin &amp; Grade
                      </p>
                      <Link
                        href="/catalog?type=Diamond"
                        onClick={() => setOpenMenu(null)}
                        className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary py-0.5"
                      >
                        Natural Diamonds (D–F)
                      </Link>
                      <Link
                        href="/catalog?type=Diamond"
                        onClick={() => setOpenMenu(null)}
                        className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary py-0.5"
                      >
                        GIA Ideal Symmetry
                      </Link>
                      <Link
                        href="/catalog?type=Diamond"
                        onClick={() => setOpenMenu(null)}
                        className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary py-0.5"
                      >
                        Type IIa Collector Parcels
                      </Link>
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <p className="font-body text-label-sm text-light-on-surface uppercase tracking-wider mb-gutter-xs">
                        Settings &amp; Bands
                      </p>
                      <Link
                        href="/#diamonds-by-shape"
                        onClick={() => setOpenMenu(null)}
                        className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary py-0.5"
                      >
                        Platinum Solitaires
                      </Link>
                      <Link
                        href="/#bespoke"
                        onClick={() => setOpenMenu(null)}
                        className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary py-0.5"
                      >
                        Bespoke Three-Stone
                      </Link>
                      <Link
                        href="/catalog"
                        onClick={() => setOpenMenu(null)}
                        className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary py-0.5"
                      >
                        French-Cut Pavé Halos
                      </Link>
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <p className="font-body text-label-sm text-light-on-surface uppercase tracking-wider mb-gutter-xs">
                        Consultation
                      </p>
                      <Link
                        href="/appointments"
                        onClick={() => setOpenMenu(null)}
                        className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary py-0.5"
                      >
                        Virtual Diamond Viewing
                      </Link>
                      <Link
                        href="/#journal"
                        onClick={() => setOpenMenu(null)}
                        className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary py-0.5"
                      >
                        4Cs &amp; Ratio Guides
                      </Link>
                    </div>
                  </div>
                  <div className="col-span-3 flex flex-col gap-gutter-sm border-l border-light-outline-variant pl-gutter-lg">
                    <div className="w-full h-44 overflow-hidden rounded-sm bg-light-surface-container">
                      <img
                        src={IMAGES.menu_diamonds_feature}
                        alt="Certified Natural Diamonds"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="font-display text-title-md text-light-on-surface">
                      Natural &amp; Ideal-Cut Diamonds
                    </p>
                    <Link
                      href="/catalog?type=Diamond"
                      onClick={() => setOpenMenu(null)}
                      className="font-body text-label-sm text-light-secondary uppercase tracking-wider hover:underline"
                    >
                      Search Diamonds →
                    </Link>
                  </div>
                </div>
              )}

              {/* 5. Bespoke Left-Rail Mega Menu */}
              {openMenu === 'bespoke' && (
                <div className="max-w-7xl mx-auto px-page-margin py-gutter-xl grid grid-cols-12 gap-gutter-lg items-start">
                  <div className="col-span-3 flex flex-col border-r border-light-outline-variant pr-gutter-md">
                    {Object.entries(BESPOKE_CATEGORIES).map(([key, item]) => (
                      <button
                        key={key}
                        type="button"
                        onMouseEnter={() => {
                          setBespokeCat(key);
                          setPreviewImg(item.img);
                          setPreviewTitle(item.heading);
                        }}
                        onClick={() => setBespokeCat(key)}
                        className={`w-full text-left flex items-center justify-between px-gutter-md py-gutter-sm rounded-sm font-body text-body-md transition-colors ${
                          bespokeCat === key
                            ? 'bg-light-surface-variant text-light-primary font-bold'
                            : 'text-light-on-surface hover:bg-light-surface-container'
                        }`}
                      >
                        <span className="flex items-center gap-gutter-sm">
                          <Compass className="w-4 h-4 text-light-secondary" />
                          <span>{item.label}</span>
                        </span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    ))}
                  </div>
                  <div className="col-span-6 flex flex-col gap-gutter-md">
                    <div>
                      <p className="font-body text-label-sm text-light-secondary uppercase tracking-wider">
                        {BESPOKE_CATEGORIES[bespokeCat].heading}
                      </p>
                      <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                        {BESPOKE_CATEGORIES[bespokeCat].desc}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-gutter-sm">
                      {BESPOKE_CATEGORIES[bespokeCat].links.map((lnk) => (
                        <Link
                          key={lnk.label}
                          href={lnk.href}
                          onClick={() => setOpenMenu(null)}
                          onMouseEnter={() => {
                            setPreviewImg(lnk.img);
                            setPreviewTitle(lnk.title);
                          }}
                          className="flex items-center gap-2 font-body text-body-md text-light-on-surface hover:text-light-primary py-1"
                        >
                          <Headphones className="w-3.5 h-3.5 text-light-secondary shrink-0" />
                          <span>{lnk.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div className="col-span-3 flex flex-col gap-gutter-sm border-l border-light-outline-variant pl-gutter-lg">
                    <div className="w-full h-44 overflow-hidden rounded-sm bg-light-surface-container">
                      <img
                        src={resolveImage(previewImg)}
                        alt={previewTitle}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="font-display text-title-md text-light-on-surface">{previewTitle}</p>
                    <Link
                      href="/appointments"
                      onClick={() => setOpenMenu(null)}
                      className="font-body text-label-sm text-light-secondary uppercase tracking-wider hover:underline"
                    >
                      Schedule Bespoke Session →
                    </Link>
                  </div>
                </div>
              )}

              {/* 6. Gifts Left-Rail Mega Menu */}
              {openMenu === 'gifts' && (
                <div className="max-w-7xl mx-auto px-page-margin py-gutter-xl grid grid-cols-12 gap-gutter-lg items-start">
                  <div className="col-span-3 flex flex-col border-r border-light-outline-variant pr-gutter-md">
                    {Object.entries(GIFTS_CATEGORIES).map(([key, item]) => (
                      <button
                        key={key}
                        type="button"
                        onMouseEnter={() => {
                          setGiftsCat(key);
                          setPreviewImg(item.img);
                          setPreviewTitle(item.title);
                        }}
                        onClick={() => setGiftsCat(key)}
                        className={`w-full text-left flex items-center justify-between px-gutter-md py-gutter-sm rounded-sm font-body text-body-md transition-colors ${
                          giftsCat === key
                            ? 'bg-light-surface-variant text-light-primary font-bold'
                            : 'text-light-on-surface hover:bg-light-surface-container'
                        }`}
                      >
                        <span className="flex items-center gap-gutter-sm">
                          <Calendar className="w-4 h-4 text-light-secondary" />
                          <span>{item.label}</span>
                        </span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    ))}
                  </div>
                  <div className="col-span-6 grid grid-cols-2 gap-gutter-md">
                    {GIFTS_CATEGORIES[giftsCat].links.map((lnk) => (
                      <Link
                        key={lnk.label}
                        href={lnk.href}
                        onClick={() => setOpenMenu(null)}
                        onMouseEnter={() => {
                          setPreviewImg(lnk.img);
                          setPreviewTitle(lnk.title);
                        }}
                        className="flex items-center gap-2 font-body text-body-md text-light-on-surface-variant hover:text-light-primary py-1"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-light-secondary shrink-0" />
                        <span>{lnk.label}</span>
                      </Link>
                    ))}
                  </div>
                  <div className="col-span-3 flex flex-col gap-gutter-sm border-l border-light-outline-variant pl-gutter-lg">
                    <div className="w-full h-44 overflow-hidden rounded-sm bg-light-surface-container">
                      <img
                        src={resolveImage(previewImg)}
                        alt={previewTitle}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="font-display text-title-md text-light-on-surface">{previewTitle}</p>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {GIFTS_CATEGORIES[giftsCat].sub}
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileNavOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 lg:hidden flex"
            onClick={() => setMobileNavOpen(false)}
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="w-80 max-w-full bg-light-surface-container-lowest h-full p-gutter-lg flex flex-col gap-gutter-lg overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-md">
                <img
                  src={IMAGES.zambial_logo}
                  alt="Zambial Emeralds"
                  referrerPolicy="no-referrer"
                  className="h-9 w-auto object-contain"
                />
                <button
                  type="button"
                  aria-label="Close mobile menu"
                  onClick={() => setMobileNavOpen(false)}
                  className="p-2 rounded-full hover:bg-light-surface-container"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex flex-col gap-gutter-sm">
                <Link href="/catalog?type=Diamond" className="py-2 font-body text-title-md border-b border-light-outline-variant/60">
                  Engagement &amp; Bridal
                </Link>
                <Link href="/catalog" className="py-2 font-body text-title-md border-b border-light-outline-variant/60">
                  Loose Gemstones
                </Link>
                <Link href="/catalog" className="py-2 font-body text-title-md border-b border-light-outline-variant/60">
                  Fine Jewelry
                </Link>
                <Link href="/catalog?type=Diamond" className="py-2 font-body text-title-md border-b border-light-outline-variant/60">
                  Certified Diamonds
                </Link>
                <Link href="/#bespoke" className="py-2 font-body text-title-md border-b border-light-outline-variant/60">
                  Bespoke Atelier
                </Link>
                <Link href="/#birthstones" className="py-2 font-body text-title-md border-b border-light-outline-variant/60">
                  Birthstones &amp; Gifts
                </Link>
                <Link href="/appointments" className="py-2 font-body text-title-md text-light-primary font-semibold border-b border-light-outline-variant/60">
                  Book Consultation
                </Link>
                <Link href="/#journal" className="py-2 font-body text-title-md">
                  The Journal
                </Link>
              </div>
              <div className="mt-auto pt-gutter-md border-t border-light-outline-variant flex items-center justify-between">
                <span className="font-body text-label-sm uppercase text-light-on-surface-variant">Currency</span>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  aria-label="Select currency"
                  className="px-2 py-1 border border-light-outline-variant rounded-sm font-body text-label-sm bg-light-surface-container-low"
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                  <option value="CAD">CAD</option>
                </select>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
