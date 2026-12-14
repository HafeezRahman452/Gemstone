'use client';

import React, { Suspense } from 'react';
import { BespokeRingBuilder } from '@/components/BespokeRingBuilder';

export default function BuilderPage() {
  return (
    <div className="bg-light-surface pb-16">
      <div className="bg-dark-surface-container-lowest text-dark-on-surface border-b border-dark-outline-variant">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-dark-secondary mb-2">
            3-Step Bespoke Ring Studio
          </p>
          <h1 className="font-display text-4xl sm:text-5xl">
            Make Your Own Heirloom Ring
          </h1>
          <p className="text-sm text-dark-on-surface-variant mt-2 max-w-2xl">
            Select a GIA or AGL certified loose center stone, architect your setting gallery in 18K gold or Platinum 950, and save configurations directly to your Client Vault.
          </p>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="max-w-[1320px] mx-auto px-6 py-16 text-center text-sm font-mono text-light-on-surface-variant">
            Preparing 3-Step Ring Studio...
          </div>
        }
      >
        <BespokeRingBuilder />
      </Suspense>
    </div>
  );
}
