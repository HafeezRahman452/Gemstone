'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  Play,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { AppointmentBookingCard } from '@/components/AppointmentBookingCard';
import { useStore } from '@/components/StoreContext';
import { IMAGES } from '@/lib/images';

const APPOINTMENT_CATEGORIES = [
  {
    title: 'Colombian Emeralds',
    subtitle: 'Step-cut & antique cushions',
    img: IMAGES.bespoke_emerald_ring,
    href: '/catalog?type=Emerald',
  },
  {
    title: 'Ceylon Sapphires',
    subtitle: 'Unheated cornflower & royal',
    img: IMAGES.menu_gem_sapphire_ring,
    href: '/catalog?type=Sapphire',
  },
  {
    title: 'Burmese-Hue Rubies',
    subtitle: 'Pigeon-blood glow & certs',
    img: IMAGES.bespoke_ruby_ring,
    href: '/catalog?type=Ruby',
  },
  {
    title: 'Natural Diamonds',
    subtitle: 'Type IIa ideal proportions',
    img: IMAGES.menu_eng_natural_diamond,
    href: '/catalog?type=Diamond',
  },
  {
    title: 'Paraiba Tourmaline',
    subtitle: 'Neon copper-bearing pears',
    img: IMAGES.gem_paraiba_pear,
    href: '/catalog?type=Paraiba',
  },
  {
    title: 'Bespoke Bridal',
    subtitle: 'Custom CAD & Platinum 950',
    img: IMAGES.menu_eng_bespoke_ring,
    href: '/#bespoke',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Curate Your Shortlist',
    desc: 'Share your desired gemstone type, budget, or ring silhouette when scheduling your session.',
  },
  {
    num: '02',
    title: 'Live 4K Macro Viewing',
    desc: 'Examine stones side-by-side under north daylight and incandescent lamps via HD stream.',
  },
  {
    num: '03',
    title: 'Setting & Metal Pairing',
    desc: 'Compare loose gems atop hand-forged platinum, 18K yellow, and rose gold settings in real time.',
  },
  {
    num: '04',
    title: 'Insured Atelier Delivery',
    desc: 'Receive your certified piece accompanied by GIA, AGL, or Gübelin origin dossiers nationwide.',
  },
];

const FAQS = [
  {
    q: 'Are virtual gemstone consultations genuinely complimentary?',
    a: 'Yes. Every 30-minute video or Fifth Avenue salon session is completely complimentary with zero obligation to commission.',
  },
  {
    q: 'Can I compare multiple loose gemstones on camera side by side?',
    a: 'Absolutely. Our studio gemologists arrange 3 to 5 calibrated candidates on millimeter scale cards under color-calibrated studio lighting.',
  },
  {
    q: 'What laboratory documentation accompanies each purchase?',
    a: 'All loose stones and center gems ship with original physical certificates from GIA, AGL, IGI, or Gübelin detailing origin and any treatment.',
  },
  {
    q: 'How long does a bespoke ring commission take after consultation?',
    a: 'Custom wax modeling takes 4 business days for your approval, followed by 10 to 14 days for Platinum 950 or 18K gold hand-forging and setting.',
  },
];

export default function AppointmentsPage() {
  const { setIsVideoTourOpen, formatPrice } = useStore();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main>
      {/* 1. Virtual Consultation Hero */}
      <section className="relative bg-light-primary text-light-on-primary overflow-hidden border-b border-light-primary-container">
        <div className="max-w-7xl mx-auto px-4 md:px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg z-10">
            <span className="font-body text-label-md text-light-inverse-primary uppercase tracking-widest">
              Free Private Consultation · New York Fifth Ave Studio
            </span>
            <h1 className="font-display text-display-md lg:text-display-lg font-medium text-light-on-primary text-balance">
              Experience Gems Like Never Before
            </h1>
            <p className="font-body text-body-lg text-light-inverse-on-surface max-w-prose text-pretty">
              Examine unheated sapphires, Muzo emeralds, and custom mountings side-by-side over live 4K macro optics with a GIA graduate gemologist—from the comfort of your home or in our 47th Street salon.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a
                href="#booking-widget"
                className="inline-flex items-center justify-center px-gutter-xl py-gutter-md bg-light-secondary text-light-on-secondary rounded-sm font-body text-label-lg uppercase tracking-wider hover:bg-light-on-primary hover:text-light-primary transition-colors"
              >
                Schedule 30-Min Consultation
              </a>
              <button
                type="button"
                onClick={() => setIsVideoTourOpen(true)}
                className="inline-flex items-center gap-2 px-gutter-lg py-gutter-md border border-light-inverse-primary text-light-on-primary rounded-sm font-body text-label-lg uppercase tracking-wider hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Watch Studio Preview</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-md overflow-hidden border border-dark-secondary/40 shadow-2xl h-[360px] lg:h-[420px]">
              <img
                src={IMAGES.appointments_virtual_hero}
                alt="Gemologist showcasing loose emeralds in private studio lighting"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-gutter-lg">
                <div className="flex items-center justify-between w-full gap-4">
                  <div>
                    <span className="font-body text-label-sm text-light-inverse-primary uppercase tracking-wider">
                      Direct Lab &amp; Vault Access
                    </span>
                    <p className="font-display text-title-lg text-white">
                      Private One-on-One Macro Session
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsVideoTourOpen(true)}
                    aria-label="Open studio tour"
                    className="w-12 h-12 rounded-full bg-light-secondary text-light-on-secondary flex items-center justify-center shrink-0 hover:scale-110 transition-transform cursor-pointer"
                  >
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4-Col Assurance Strip */}
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant py-gutter-lg px-4 md:px-page-margin">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          <div className="flex items-center gap-gutter-sm">
            <ShieldCheck className="w-6 h-6 text-light-secondary shrink-0" />
            <div>
              <p className="font-body text-label-md text-light-on-surface uppercase font-semibold">
                GIA &amp; AGL Certified
              </p>
              <p className="font-body text-label-sm text-light-on-surface-variant">
                Authentic origin &amp; treatment dossiers
              </p>
            </div>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <Sparkles className="w-6 h-6 text-light-secondary shrink-0" />
            <div>
              <p className="font-body text-label-md text-light-on-surface uppercase font-semibold">
                4K Macro Studio
              </p>
              <p className="font-body text-label-sm text-light-on-surface-variant">
                Color-true daylight comparison
              </p>
            </div>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <Truck className="w-6 h-6 text-light-secondary shrink-0" />
            <div>
              <p className="font-body text-label-md text-light-on-surface uppercase font-semibold">
                Insured Armored Transit
              </p>
              <p className="font-body text-label-sm text-light-on-surface-variant">
                Complimentary worldwide courier
              </p>
            </div>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <Award className="w-6 h-6 text-light-secondary shrink-0" />
            <div>
              <p className="font-body text-label-md text-light-on-surface uppercase font-semibold">
                Lifetime Atelier Care
              </p>
              <p className="font-body text-label-sm text-light-on-surface-variant">
                Annual prong check &amp; polishing
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Shop By Category 6-Column Showcase */}
      <section className="py-section px-4 md:px-page-margin bg-light-surface">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-gutter-xl">
            <span className="font-body text-label-md text-light-secondary uppercase tracking-widest">
              Prepare Your Viewing Tray
            </span>
            <h2 className="font-display text-headline-lg text-light-on-surface mt-1">
              Shop By Category
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-md">
            {APPOINTMENT_CATEGORIES.map((cat) => (
              <Link
                key={cat.title}
                href={cat.href}
                className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col hover:border-light-secondary transition-colors"
              >
                <div className="h-40 overflow-hidden bg-light-surface-container-low">
                  <img
                    src={cat.img}
                    alt={cat.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-gutter-md flex flex-col gap-1">
                  <h3 className="font-display text-title-md font-medium text-light-on-surface group-hover:text-light-primary">
                    {cat.title}
                  </h3>
                  <span className="font-body text-label-sm text-light-on-surface-variant">
                    {cat.subtitle}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How Virtual Consultation Works + Studio Display */}
      <section className="py-section px-4 md:px-page-margin bg-light-primary text-light-on-primary">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div>
              <span className="font-body text-label-md text-light-inverse-primary uppercase tracking-widest">
                Private Atelier Process
              </span>
              <h2 className="font-display text-display-md text-light-on-primary mt-1">
                How Virtual Consultation Works
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {STEPS.map((step) => (
                <div
                  key={step.num}
                  className="bg-light-primary-container/60 border border-light-inverse-primary/25 rounded-sm p-gutter-lg flex flex-col gap-gutter-xs"
                >
                  <span className="font-mono text-mono-md text-dark-secondary font-medium">
                    {step.num}
                  </span>
                  <h3 className="font-display text-title-lg text-light-on-primary font-medium">
                    {step.title}
                  </h3>
                  <p className="font-body text-body-md text-light-inverse-on-surface">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-md overflow-hidden border border-dark-secondary/40 shadow-2xl h-[420px] relative">
              <img
                src={IMAGES.appointments_studio_display}
                alt="Fifth Avenue Zambial Gemological Consultation Studio"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-gutter-lg">
                <p className="font-display text-headline-md text-white">
                  50 W 47th St · Suite 1800
                </p>
                <p className="font-body text-body-md text-light-inverse-on-surface">
                  In-person salon viewings also available Mon–Sat
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Schedule Your Appointment Card */}
      <section
        id="booking-widget"
        className="py-section px-4 md:px-page-margin bg-gradient-to-b from-light-secondary-container/25 via-light-surface-container-low to-light-surface-container-low border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-gutter-xl">
            <h2 className="font-display text-display-md text-light-on-surface">
              Schedule Your Appointment
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant mt-1">
              Select a date and EST studio slot to reserve live viewing time with our senior gemologist.
            </p>
          </div>
          <AppointmentBookingCard />
        </div>
      </section>

      {/* 6. Featured Piece & FAQ Accordion */}
      <section className="py-section px-4 md:px-page-margin bg-light-surface">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Featured Highlight */}
          <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden">
            <div className="h-64 overflow-hidden bg-light-primary">
              <img
                src={IMAGES.bespoke_emerald_lady}
                alt="Featured Colombian Emerald Three-Stone Ring"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-body text-label-sm text-light-secondary uppercase tracking-widest">
                Featured Viewing Request
              </span>
              <h3 className="font-display text-headline-md text-light-on-surface">
                Muzo Three-Stone Heirloom Ring
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Hand-forged in Platinum 950 with tapered French-cut diamond side stones. Reserve a viewing to inspect loose center stone options starting at {formatPrice(6850)}.
              </p>
              <Link
                href="/catalog?type=Emerald"
                className="mt-2 inline-flex items-center gap-1.5 font-body text-label-md text-light-primary uppercase tracking-wider underline underline-offset-4 hover:text-light-secondary"
              >
                <span>Browse Loose Emeralds</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div>
              <span className="font-body text-label-md text-light-secondary uppercase tracking-widest">
                Consultation Concierge
              </span>
              <h2 className="font-display text-headline-lg text-light-on-surface mt-1">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full text-left p-gutter-lg flex items-center justify-between gap-4 cursor-pointer hover:bg-light-surface-container-low/50"
                    >
                      <span className="font-display text-title-lg font-medium text-light-on-surface flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-light-secondary shrink-0" />
                        <span>{faq.q}</span>
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-light-on-surface-variant transition-transform shrink-0 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-gutter-lg pb-gutter-lg pt-1 border-t border-light-outline-variant/60 font-body text-body-md text-light-on-surface-variant">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
