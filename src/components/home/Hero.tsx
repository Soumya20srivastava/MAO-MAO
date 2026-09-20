"use client";

import Link from "next/link";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import HeroAnimations from "./HeroAnimations";
import ParticleField from "./ParticleField";

function BotanicalDivider() {
  return (
    <div className="hero-divider flex items-center gap-4 w-full max-w-sm mx-auto" aria-hidden="true">
      <span className="flex-1 h-px bg-muted-gold/40" />
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-muted-gold opacity-60">
        <circle cx="9" cy="9" r="2" fill="currentColor" />
        <path d="M9 1v4M9 13v4M1 9h4M13 9h4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
        <path d="M3.22 3.22l2.83 2.83M11.95 11.95l2.83 2.83M14.78 3.22l-2.83 2.83M5.05 11.95l-2.83 2.83" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" opacity="0.5" />
      </svg>
      <span className="flex-1 h-px bg-muted-gold/40" />
    </div>
  );
}

function CherryTree({ className }: { className?: string }) {
  return (
    <svg id="cherry-tree" width="80" height="100" viewBox="0 0 80 100" fill="none"
      xmlns="http://www.w3.org/2000/svg" className={cn("select-none", className)} aria-hidden="true">
      <path d="M38 98 C37 80 36 68 38 55" stroke="#7a5c3a" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M38 72 C28 65 18 60 12 52" stroke="#7a5c3a" strokeWidth="2" strokeLinecap="round" />
      <path d="M38 68 C48 62 58 56 64 48" stroke="#7a5c3a" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 52 C8 44 6 38 10 30" stroke="#7a5c3a" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M64 48 C68 40 70 34 66 26" stroke="#7a5c3a" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M38 58 C38 50 37 42 38 34" stroke="#7a5c3a" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="10" cy="26" r="10" fill="#C9969A" opacity="0.7" />
      <circle cx="22" cy="18" r="8" fill="#d4a0a4" opacity="0.65" />
      <circle cx="38" cy="14" r="11" fill="#C9969A" opacity="0.75" />
      <circle cx="54" cy="18" r="8" fill="#d4a0a4" opacity="0.65" />
      <circle cx="66" cy="24" r="9" fill="#C9969A" opacity="0.68" />
      <circle cx="30" cy="22" r="7" fill="#e0b4b8" opacity="0.55" />
      <circle cx="48" cy="22" r="7" fill="#e0b4b8" opacity="0.55" />
      <circle cx="38" cy="26" r="6" fill="#f0cdd0" opacity="0.45" />
    </svg>
  );
}

export default function Hero() {
  const petalContainerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6"
      aria-label="Hero — MAOMAO Botanical Apothecary"
    >
      {/* GSAP animation controller */}
      <HeroAnimations />

      {/* Background motifs */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <svg className="absolute top-0 right-0 w-[480px] h-[480px] opacity-[0.06] text-jade" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="55" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="30" stroke="currentColor" strokeWidth="0.5" />
          {[0,30,60,90,120,150,180,210,240,270,300,330].map((deg) => (
            <line key={deg} x1="100" y1="100"
              x2={100 + 80 * Math.cos((deg * Math.PI) / 180)}
              y2={100 + 80 * Math.sin((deg * Math.PI) / 180)}
              stroke="currentColor" strokeWidth="0.3" />
          ))}
          {[0,45,90,135,180,225,270,315].map((deg) => {
            const x = 100 + 80 * Math.cos((deg * Math.PI) / 180);
            const y = 100 + 80 * Math.sin((deg * Math.PI) / 180);
            return <ellipse key={deg} cx={x} cy={y} rx="6" ry="12"
              transform={`rotate(${deg + 90}, ${x}, ${y})`} fill="currentColor" opacity="0.5" />;
          })}
        </svg>
        <svg className="absolute bottom-0 left-0 w-[320px] h-[320px] opacity-[0.05] text-jade-deep" viewBox="0 0 200 200" fill="none">
          {[0,60,120,180,240,300].map((deg) => {
            const x2 = 100 + 90 * Math.cos((deg * Math.PI) / 180);
            const y2 = 100 + 90 * Math.sin((deg * Math.PI) / 180);
            return (
              <g key={deg}>
                <line x1="100" y1="100" x2={x2} y2={y2} stroke="currentColor" strokeWidth="0.5" />
                <ellipse cx={(100+x2)/2} cy={(100+y2)/2} rx="5" ry="14"
                  transform={`rotate(${deg+90}, ${(100+x2)/2}, ${(100+y2)/2})`}
                  fill="currentColor" opacity="0.6" />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Petal drift container */}
      <div ref={petalContainerRef} id="petal-container"
        className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true" />

      {/* Three.js particle field */}
      <ParticleField />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto">
        <p className="hero-eyebrow font-sans text-xs tracking-[0.3em] uppercase text-muted-gold mb-6 opacity-0">
          Botanical Apothecary
        </p>
        <h1 className="hero-wordmark font-serif text-[clamp(4rem,12vw,9rem)] font-light tracking-[0.15em] text-ink leading-none mb-4 opacity-0">
          MAOMAO
        </h1>
        <BotanicalDivider />
        <p className="hero-tagline font-serif text-[clamp(1rem,2.5vw,1.4rem)] italic font-light text-ink/70 mt-6 mb-3 max-w-xl opacity-0">
          Where curiosity meets the living world of plants.
        </p>
        <p className="hero-sub font-sans text-sm text-ink/50 mb-10 max-w-md leading-relaxed opacity-0">
          Explore the herbarium, identify specimens, and ask questions —
          every answer grounded in real botanical science.
        </p>
        <div className="hero-ctas flex flex-col sm:flex-row gap-4 opacity-0">
          <Link href="/herbarium"
            className="px-8 py-3 bg-jade-deep text-parchment font-sans text-sm tracking-wider uppercase hover:bg-jade transition-colors duration-300">
            Browse Herbarium
          </Link>
          <Link href="/identify"
            className="px-8 py-3 border border-ink/30 text-ink font-sans text-sm tracking-wider uppercase hover:border-jade hover:text-jade transition-colors duration-300">
            Identify a Specimen
          </Link>
        </div>
      </div>

      {/* Cherry tree */}
      <div className="hero-tree absolute bottom-8 left-8 opacity-0">
        <CherryTree />
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0" aria-hidden="true">
        <span className="font-sans text-[10px] tracking-[0.25em] uppercase text-ink/30">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-muted-gold/50 to-transparent" />
      </div>
    </section>
  );
}
