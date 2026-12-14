'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Pause, Play, ShieldCheck, Sparkles, Video } from 'lucide-react';
import { IMAGES } from '@/lib/images';
import { useStore } from './StoreContext';

export function HeroAtelierSection() {
  const { setActiveModal } = useStore();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [motionPaused, setMotionPaused] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || motionPaused) return;

    let animId = 0;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const motes = Array.from({ length: 28 }, (_, idx) => ({
      x: (idx * 73) % (canvas.width || 1200),
      y: (idx * 47) % (canvas.height || 680),
      r: 0.9 + (idx % 3) * 0.65,
      vy: -0.18 - (idx % 4) * 0.08,
      vx: ((idx % 2 === 0 ? 1 : -1) * 0.09),
      alpha: 0.18 + (idx % 5) * 0.08,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const m of motes) {
        m.y += m.vy;
        m.x += m.vx;
        if (m.y < -10) m.y = canvas.height + 10;
        if (m.x < -10) m.x = canvas.width + 10;
        if (m.x > canvas.width + 10) m.x = -10;

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(223, 189, 118, ${m.alpha})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(render);
    };
    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [motionPaused]);

  return (
    <section
      className={`relative overflow-hidden bg-dark-surface-container-lowest text-dark-on-surface ${
        motionPaused ? 'hero-paused' : ''
      }`}
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[580px] lg:min-h-[650px]">
        {/* Left Editorial Focal Column */}
        <div className="lg:col-span-6 relative z-10 px-6 sm:px-10 lg:px-14 py-14 lg:py-20 flex flex-col justify-between bg-gradient-to-br from-dark-surface-container-lowest via-dark-surface-container-low to-dark-surface-container-lowest">
          <div className="space-y-6 max-w-xl">
            <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.18em] text-dark-secondary">
              <span>Kagem Origin Reserve</span>
              <span aria-hidden="true">·</span>
              <span>GIA & AGL Certified</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] font-normal tracking-tight text-balance">
              Natural Emeralds &amp; Bespoke High Jewelry
            </h1>

            <p className="text-base sm:text-lg text-dark-on-surface-variant leading-relaxed">
              Pair mine-direct Zambian emeralds, unheated Ceylon sapphires, and pigeon-blood rubies with architectural Fifth Avenue settings in 18K gold or Platinum 950.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/builder"
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-dark-secondary text-dark-on-secondary text-xs font-semibold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
              >
                <Sparkles className="w-4 h-4" />
                Make Your Own Ring
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/catalog"
                className="inline-flex items-center gap-2 px-6 py-4 border border-dark-outline-variant text-dark-on-surface text-xs tracking-[0.14em] uppercase whitespace-nowrap shrink-0 hover:border-dark-secondary transition-colors"
              >
                Explore Loose Vault
              </Link>
            </div>
          </div>

          {/* Quantified Trust Strip */}
          <div className="pt-10 mt-10 border-t border-dark-outline-variant grid grid-cols-3 gap-6">
            <div>
              <p className="font-mono text-xl sm:text-2xl text-dark-secondary tabular-nums">1,680+</p>
              <p className="text-xs text-dark-on-surface-variant mt-0.5">Certified Loose Parcels</p>
            </div>
            <div>
              <p className="font-mono text-xl sm:text-2xl text-dark-secondary tabular-nums">48h</p>
              <p className="text-xs text-dark-on-surface-variant mt-0.5">Custom CAD Turnaround</p>
            </div>
            <div>
              <p className="font-mono text-xl sm:text-2xl text-dark-secondary tabular-nums">100%</p>
              <p className="text-xs text-dark-on-surface-variant mt-0.5">Dual-Lab Provenance</p>
            </div>
          </div>
        </div>

        {/* Right Animated Macro Gemstone Showcase */}
        <div className="lg:col-span-6 relative min-h-[380px] lg:min-h-full overflow-hidden bg-dark-surface-container-lowest">
          <img
            src={IMAGES.emeraldHero}
            alt="Faceted Zambian Muzo-green emerald resting on fern-lit mineral specimen"
            referrerPolicy="no-referrer"
            className="hero-video-motion absolute inset-0 w-full h-full object-cover"
          />
          <img
            src={IMAGES.bespokeEmeraldRing}
            alt="Handcrafted 18k yellow gold Zambian emerald ring with baguette side diamonds"
            referrerPolicy="no-referrer"
            className="hero-scene-top absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
          <div className="hero-facet-sweep absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" />
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

          {/* Studio Inspection Trigger */}
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setActiveModal('video')}
              className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-dark-surface-container-lowest/90 backdrop-blur-md border border-dark-outline-variant text-xs tracking-[0.12em] uppercase text-dark-on-surface hover:border-dark-secondary transition-colors"
            >
              <Video className="w-4 h-4 text-dark-secondary" />
              Inside the Atelier
            </button>

            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-dark-on-surface bg-black/50 backdrop-blur-sm px-3 py-2">
                <ShieldCheck className="w-3.5 h-3.5 text-dark-secondary" />
                Zero Synthetic Inventory
              </span>
              <button
                type="button"
                onClick={() => setMotionPaused((p) => !p)}
                aria-label={motionPaused ? 'Resume macro animation' : 'Pause macro animation'}
                className="p-2.5 bg-black/60 border border-dark-outline-variant text-dark-on-surface hover:border-dark-secondary transition-colors"
              >
                {motionPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
