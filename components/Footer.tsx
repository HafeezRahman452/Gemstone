'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Gem, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useStore } from './StoreContext';

export function Footer() {
  const { submitSourcingRequest, openJournal } = useStore();
  const [desire, setDesire] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSourcingSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!desire.trim() || !email.trim()) return;
    setSubmitting(true);
    try {
      const ok = await submitSourcingRequest(desire, email, 'Bespoke Concierge');
      if (ok) {
        setSubmitted(true);
        setDesire('');
        setEmail('');
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <footer
      id="vault-sourcing"
      className="bg-dark-surface-container-lowest text-dark-on-surface border-t border-dark-outline-variant"
    >
      <div className="max-w-[1320px] mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-dark-outline-variant">
          {/* Brand & Salon */}
          <div className="lg:col-span-4 space-y-5">
            <div className="inline-flex items-center gap-2.5">
              <Gem className="w-5 h-5 text-dark-secondary" />
              <span className="font-display text-2xl tracking-[0.16em] uppercase">Zambial</span>
            </div>
            <p className="text-sm text-dark-on-surface-variant leading-relaxed max-w-sm">
              Mine-direct certified Zambian emeralds, unheated Ceylon sapphires, and Mozambique rubies crafted to bespoke proportions in New York.
            </p>
            <div className="space-y-2 text-xs text-dark-on-surface-variant">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-dark-secondary shrink-0" />
                Fifth Avenue Private Salon · Suite 1402, New York
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-dark-secondary shrink-0" />
                +1 (212) 555-0194 · Private Concierge Desk
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-dark-secondary shrink-0" />
                Dual GIA & AGL Origin Verification Guaranteed
              </p>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-[11px] font-mono uppercase tracking-[0.16em] text-dark-secondary mb-4">
                Loose Vault
              </h3>
              <ul className="space-y-2.5 text-sm text-dark-on-surface-variant">
                <li>
                  <Link href="/emerald/basic-search" className="hover:text-dark-on-surface transition-colors">
                    Zambian Emeralds
                  </Link>
                </li>
                <li>
                  <Link href="/alexandrite/basic-search" className="hover:text-dark-on-surface transition-colors">
                    Color-Change Alexandrite
                  </Link>
                </li>
                <li>
                  <Link href="/hessonite-garnet/basic-search" className="hover:text-dark-on-surface transition-colors">
                    Hessonite &amp; Tsavorite
                  </Link>
                </li>
                <li>
                  <Link href="/ruby/basic-search" className="hover:text-dark-on-surface transition-colors">
                    Unheated Rubies &amp; Spinel
                  </Link>
                </li>
                <li>
                  <Link href="/sapphire/basic-search" className="hover:text-dark-on-surface transition-colors">
                    Ceylon Sapphires
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-mono uppercase tracking-[0.16em] text-dark-secondary mb-4">
                Atelier Services
              </h3>
              <ul className="space-y-2.5 text-sm text-dark-on-surface-variant">
                <li>
                  <Link href="/jewelry" className="hover:text-dark-on-surface transition-colors">
                    Preset Fine Jewelry
                  </Link>
                </li>
                <li>
                  <Link href="/builder" className="hover:text-dark-on-surface transition-colors">
                    Make Your Own Ring
                  </Link>
                </li>
                <li>
                  <Link href="/appointments" className="hover:text-dark-on-surface transition-colors">
                    Book Private Viewing
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openJournal(0)}
                    className="hover:text-dark-on-surface transition-colors text-left"
                  >
                    Origin & Oil Guides
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openJournal(1)}
                    className="hover:text-dark-on-surface transition-colors text-left"
                  >
                    GIA & AGL Standards
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Private Sourcing Dispatch */}
          <div className="lg:col-span-4 bg-dark-surface-container-low border border-dark-outline-variant p-6">
            <h3 className="font-display text-xl text-dark-on-surface mb-1">
              Private Mine Sourcing Request
            </h3>
            <p className="text-xs text-dark-on-surface-variant mb-4 leading-relaxed">
              Looking for an exact carat weight or unheated origin? Dispatch a private brief directly to our New York lapidary desk.
            </p>
            {submitted ? (
              <div className="p-4 bg-dark-surface-container border border-dark-outline-variant text-xs text-dark-on-surface flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-dark-secondary shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold mb-1">Brief Recorded in Vault</p>
                  <p className="text-dark-on-surface-variant">
                    A Senior GIA Gemologist will email matched uncut/cut parcels within 24 hours.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSourcingSubmit} className="space-y-3">
                <input
                  type="text"
                  required
                  maxLength={300}
                  value={desire}
                  onChange={(e) => setDesire(e.target.value)}
                  placeholder="e.g., 3.5 ct Unheated Zambian Emerald, Octagon"
                  className="w-full px-3 py-2.5 bg-dark-surface border border-dark-outline-variant text-xs text-dark-on-surface placeholder:text-dark-on-surface-variant/60 focus:outline-none focus:border-dark-secondary"
                />
                <input
                  type="email"
                  required
                  maxLength={180}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Collector email address"
                  className="w-full px-3 py-2.5 bg-dark-surface border border-dark-outline-variant text-xs text-dark-on-surface placeholder:text-dark-on-surface-variant/60 focus:outline-none focus:border-dark-secondary"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-dark-secondary text-dark-on-secondary text-xs font-semibold tracking-[0.12em] uppercase hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {submitting ? 'Dispatching Brief...' : 'Dispatch Sourcing Brief'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-dark-on-surface-variant">
          <p>© {new Date().getFullYear()} Zambial Emeralds Haute Joaillerie. All certified inventory verified.</p>
          <div className="flex items-center gap-5">
            <Link href="/catalog" className="hover:text-dark-on-surface">
              Certified Inventory
            </Link>
            <Link href="/builder" className="hover:text-dark-on-surface">
              Ring Studio
            </Link>
            <Link href="/appointments" className="hover:text-dark-on-surface">
              Salon Concierge
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
