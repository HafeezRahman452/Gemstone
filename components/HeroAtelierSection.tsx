'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Pause, Play } from 'lucide-react';
import { IMAGES } from '@/lib/images';

interface SparkleMote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  speed: number;
  twinkle: boolean;
}

export function HeroAtelierSection() {
  const [paused, setPaused] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let motes: SparkleMote[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      motes = Array.from({ length: 28 }, (_, idx) => ({
        x: (0.42 + Math.random() * 0.56) * parent.clientWidth,
        y: Math.random() * parent.clientHeight,
        r: 1.1 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 0.14,
        vy: -0.06 - Math.random() * 0.14,
        phase: Math.random() * Math.PI * 2,
        speed: 0.015 + Math.random() * 0.025,
        twinkle: idx % 3 === 0,
      }));
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      ctx.clearRect(0, 0, w, h);

      for (const m of motes) {
        if (!paused) {
          m.x += m.vx;
          m.y += m.vy;
          m.phase += m.speed;
          if (m.y < -10) m.y = h + 10;
          if (m.x < w * 0.38) m.x = w - 10;
          if (m.x > w + 10) m.x = w * 0.42;
        }
        const alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(m.phase));
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = m.twinkle ? '#FFE5B4' : '#A5CFC1';
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();

        if (m.twinkle && alpha > 0.55) {
          ctx.strokeStyle = 'rgba(255, 245, 220, 0.75)';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(m.x - m.r * 3, m.y);
          ctx.lineTo(m.x + m.r * 3, m.y);
          ctx.moveTo(m.x, m.y - m.r * 3);
          ctx.lineTo(m.x, m.y + m.r * 3);
          ctx.stroke();
        }
        ctx.restore();
      }
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [paused]);

  return (
    <section
      id="hero-film-section"
      className={`relative text-light-on-primary overflow-hidden min-h-[540px] flex items-center bg-dark-surface-container-lowest ${
        paused ? 'hero-paused' : ''
      }`}
    >
      <div className="absolute inset-y-0 right-0 w-full lg:w-[58%] overflow-hidden">
        <img
          src={IMAGES.emerald_fern_hero_clean}
          alt="Cushion-cut green emerald resting on dark stone with fern leaves"
          referrerPolicy="no-referrer"
          className="hero-video-motion absolute inset-0 w-full h-full object-cover object-[78%_center]"
        />
        <img
          src={IMAGES.emerald_pedestal}
          alt="Faceted Colombian emerald resting on dark stone pedestal"
          referrerPolicy="no-referrer"
          className="hero-video-motion hero-scene-top absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-dark-surface-container-lowest via-dark-surface-container-lowest/75 to-transparent z-[2]"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-dark-surface-container-lowest via-dark-surface-container-lowest/90 to-transparent z-[2]"
      />
      <div
        aria-hidden="true"
        className="hero-facet-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-light-inverse-primary/20 to-transparent z-[3]"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full z-[5]"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-page-margin py-section">
        <div className="max-w-xl flex flex-col gap-gutter-lg">
          <span className="font-body text-label-md text-light-inverse-primary uppercase tracking-widest drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
            Ever Green and Exceptional
          </span>
          <h1 className="font-display text-display-lg font-medium tracking-tight text-light-on-primary text-balance drop-shadow-[0_2px_14px_rgba(0,0,0,0.8)]">
            Emeralds
          </h1>
          <p className="font-body text-body-lg text-light-inverse-on-surface max-w-prose text-pretty drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]">
            Explore over 14,000 GIA and IGI certified natural loose gemstones—hand-selected for saturation, proportion, and provenance—or commission a bespoke heirloom setting.
          </p>
          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <a
              href="#gemstone-search"
              className="inline-flex items-center justify-center px-gutter-lg py-gutter-md bg-light-secondary text-light-on-secondary rounded-sm uppercase tracking-wider transition-colors duration-state-change hover:bg-light-on-primary hover:text-light-primary"
            >
              <span className="font-body text-label-lg">Search Loose Gemstones</span>
            </a>
            <a
              href="#bespoke"
              className="inline-flex items-center justify-center px-gutter-lg py-gutter-md border border-light-inverse-primary text-light-on-primary rounded-sm uppercase tracking-wider transition-colors duration-state-change hover:bg-light-primary/60"
            >
              <span className="font-body text-label-lg">Begin Bespoke Ring</span>
            </a>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Play atelier film motion' : 'Pause atelier film motion'}
        className="hidden sm:inline-flex absolute bottom-gutter-md right-page-margin z-10 items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary/70 border border-light-inverse-primary/30 text-light-on-primary hover:bg-light-primary transition-colors cursor-pointer"
      >
        {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
        <span className="font-body text-label-sm uppercase tracking-wider">Atelier Film</span>
      </button>
    </section>
  );
}
