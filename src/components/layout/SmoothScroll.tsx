"use client";

import { useEffect } from "react";

/**
 * Lenis smooth scroll — attached once at layout level.
 * Disabled when prefers-reduced-motion is set.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let lenis: import("@studio-freight/lenis").default | null = null;
    let rafId: number;

    async function init() {
      const { default: Lenis } = await import("@studio-freight/lenis");
      lenis = new Lenis({
        lerp: 0.08,
        smoothWheel: true,
      });

      function raf(time: number) {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      }
      rafId = requestAnimationFrame(raf);
    }

    init().catch(console.error);

    return () => {
      cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, []);

  return null;
}
