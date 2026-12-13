'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer id="footer" className="bg-light-primary text-light-on-primary pt-section pb-gutter-xl px-page-margin">
      <div className="max-w-7xl mx-auto">
        {/* Newsletter Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl pb-section border-b border-light-primary-container items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-xs">
            <span className="font-body text-label-sm text-light-inverse-primary uppercase tracking-widest">
              The Zambial Letter
            </span>
            <h2 className="font-display text-headline-md text-light-on-primary">
              Private Viewings &amp; Newly Certified Stones
            </h2>
            <p className="font-body text-body-md text-light-inverse-on-surface">
              Sent only when an extraordinary parcel arrives from the laboratory.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="lg:col-span-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm">
            {subscribed ? (
              <div className="w-full px-gutter-md py-gutter-md bg-light-primary-container border border-light-inverse-primary/30 rounded-sm flex items-center gap-gutter-sm text-light-on-primary">
                <Check className="w-5 h-5 text-light-inverse-primary shrink-0" />
                <span className="font-body text-body-md">
                  Welcome to The Zambial Letter. You will receive private parcel invitations first.
                </span>
              </div>
            ) : (
              <>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  className="flex-1 px-gutter-md py-gutter-md bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-gutter-xl py-gutter-md bg-light-secondary text-light-on-secondary rounded-sm uppercase tracking-wider hover:bg-light-on-primary hover:text-light-primary transition-colors duration-state-change"
                >
                  <span className="font-body text-label-lg">Join Letter</span>
                </button>
              </>
            )}
          </form>
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-xl py-section border-b border-light-primary-container">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-body text-label-md text-light-inverse-primary uppercase tracking-wider mb-gutter-xs">
              Shop Gemstones
            </span>
            <Link href="/catalog?type=Sapphire" className="font-body text-body-md text-light-on-primary hover:text-light-inverse-primary">
              Natural Sapphires
            </Link>
            <Link href="/catalog?type=Emerald" className="font-body text-body-md text-light-on-primary hover:text-light-inverse-primary">
              Colombian &amp; Zambian Emeralds
            </Link>
            <Link href="/catalog?type=Ruby" className="font-body text-body-md text-light-on-primary hover:text-light-inverse-primary">
              Unheated Rubies
            </Link>
            <Link href="/catalog?type=Paraiba" className="font-body text-body-md text-light-on-primary hover:text-light-inverse-primary">
              Paraiba Tourmalines
            </Link>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-body text-label-md text-light-inverse-primary uppercase tracking-wider mb-gutter-xs">
              Bespoke Services
            </span>
            <Link href="/#bespoke" className="font-body text-body-md text-light-on-primary hover:text-light-inverse-primary">
              Begin a Commission
            </Link>
            <Link href="/catalog?type=Diamond" className="font-body text-body-md text-light-on-primary hover:text-light-inverse-primary">
              Engagement Rings
            </Link>
            <Link href="/appointments" className="font-body text-body-md text-light-on-primary hover:text-light-inverse-primary">
              Private Stone Sourcing
            </Link>
            <Link href="/appointments" className="font-body text-body-md text-light-on-primary hover:text-light-inverse-primary">
              Lifetime Warranty
            </Link>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-body text-label-md text-light-inverse-primary uppercase tracking-wider mb-gutter-xs">
              Education
            </span>
            <Link href="/#journal" className="font-body text-body-md text-light-on-primary hover:text-light-inverse-primary">
              Gemstone Buying Guides
            </Link>
            <Link href="/catalog?cert=GIA" className="font-body text-body-md text-light-on-primary hover:text-light-inverse-primary">
              GIA &amp; IGI Certification
            </Link>
            <Link href="/#birthstones" className="font-body text-body-md text-light-on-primary hover:text-light-inverse-primary">
              Birthstone Index
            </Link>
            <Link href="/catalog" className="font-body text-body-md text-light-on-primary hover:text-light-inverse-primary">
              Carat &amp; Size Guide
            </Link>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-body text-label-md text-light-inverse-primary uppercase tracking-wider mb-gutter-xs">
              Concierge
            </span>
            <span className="font-body text-body-md text-light-on-primary tabular-nums">+1 (212) 575-1672</span>
            <span className="font-body text-body-md text-light-inverse-on-surface">Mon–Sat, 9:00 AM – 6:00 PM EST</span>
            <span className="font-body text-body-md text-light-inverse-on-surface">50 W 47th St, New York, NY</span>
            <Link href="/appointments" className="font-body text-label-md text-light-inverse-primary underline underline-offset-4 mt-1">
              Book Virtual Salon →
            </Link>
          </div>
        </div>

        {/* Legal Row */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-lg">
          <span className="font-body text-label-sm text-light-inverse-on-surface">
            © 2026 Zambial Emeralds Atelier. Certified Natural Gemstones &amp; Bespoke Jewelry.
          </span>
          <div className="flex items-center gap-gutter-lg font-body text-label-sm text-light-inverse-on-surface">
            <Link href="/appointments" className="hover:text-light-on-primary">Privacy Policy</Link>
            <Link href="/appointments" className="hover:text-light-on-primary">Shipping &amp; Returns</Link>
            <Link href="/catalog" className="hover:text-light-on-primary">Gemological Guarantee</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
