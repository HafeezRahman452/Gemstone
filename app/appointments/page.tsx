import React from 'react';
import { Award, Gem, ShieldCheck } from 'lucide-react';
import { AppointmentBookingCard } from '@/components/AppointmentBookingCard';
import { IMAGES } from '@/lib/images';

export default function AppointmentsPage() {
  return (
    <div className="bg-light-surface py-12 lg:py-16">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Editorial Consultation Intro */}
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-light-secondary">
            Private Concierge Desk
          </p>
          <h1 className="font-display text-4xl sm:text-5xl leading-tight text-light-on-surface">
            Meet One-on-One With Our Senior Gemologist
          </h1>
          <p className="text-sm text-light-on-surface-variant leading-relaxed">
            Compare curated parcels side-by-side under north daylight, inspect crystal jardin inclusion plots at 10× magnification, and refine bespoke prong geometry before commissioning.
          </p>

          <div className="relative aspect-[4/3] overflow-hidden border border-light-outline-variant bg-dark-surface-container-lowest">
            <img
              src={IMAGES.atelierStudio}
              alt="Zambial Emeralds Fifth Avenue Manhattan Private Salon"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-4 pt-2">
            <div className="flex items-start gap-3">
              <Gem className="w-5 h-5 text-light-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-light-on-surface">Side-by-Side Parcel Curation</p>
                <p className="text-xs text-light-on-surface-variant">
                  We pull 3 to 5 matched stones across subtle hue &amp; proportion tiers.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Award className="w-5 h-5 text-light-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-light-on-surface">Original Lab Dossier Review</p>
                <p className="text-xs text-light-on-surface-variant">
                  Walk through GIA, AGL, or IGI origin and oil/heat classifications.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-light-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-light-on-surface">Zero Obligation Advisory</p>
                <p className="text-xs text-light-on-surface-variant">
                  Complimentary consultations in person in New York or via encrypted live stream.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Interactive Calendar & Slot Scheduler */}
        <div className="lg:col-span-7">
          <AppointmentBookingCard />
        </div>
      </div>
    </div>
  );
}
