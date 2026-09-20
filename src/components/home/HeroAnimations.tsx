"use client";

import { useEffect, useRef } from "react";

/**
 * GSAP hero animations — petal drift, entrance timeline, scroll-linked parallax.
 * Runs client-side only, respects prefers-reduced-motion.
 */
export default function HeroAnimations() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    // Respect reduced motion
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let gsapModule: typeof import("gsap") | null = null;

    async function init() {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      gsapModule = { gsap } as unknown as typeof import("gsap");

      // ── Hero entrance timeline ──────────────────────────
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Kill the CSS animations — GSAP takes over
      const targets = document.querySelectorAll<HTMLElement>(
        ".hero-eyebrow, .hero-wordmark, .hero-divider, .hero-tagline, .hero-sub, .hero-ctas, .hero-tree, .hero-scroll"
      );
      targets.forEach((el) => {
        el.style.opacity = "0";
        el.style.animation = "none";
      });

      tl.fromTo(".hero-eyebrow",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.8 }, 0.3
      )
      .fromTo(".hero-wordmark",
        { opacity: 0, y: 30, letterSpacing: "0.3em" },
        { opacity: 1, y: 0, letterSpacing: "0.15em", duration: 1.1 }, 0.5
      )
      .fromTo(".hero-divider",
        { opacity: 0, scaleX: 0 },
        { opacity: 1, scaleX: 1, duration: 0.6, transformOrigin: "center" }, 1.2
      )
      .fromTo(".hero-tagline",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.8 }, 1.4
      )
      .fromTo(".hero-sub",
        { opacity: 0 },
        { opacity: 1, duration: 0.8 }, 1.6
      )
      .fromTo(".hero-ctas",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.7 }, 1.8
      )
      .fromTo(".hero-tree",
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 1 }, 1.9
      )
      .fromTo(".hero-scroll",
        { opacity: 0 },
        { opacity: 1, duration: 0.8 }, 2.2
      );

      // ── Petal drift ─────────────────────────────────────
      const container = document.getElementById("petal-container");
      if (container) {
        spawnPetals(gsap, container);
      }

      // ── Scroll reveals for sections below hero ──────────
      gsap.utils.toArray<HTMLElement>(".reveal-up").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      // ── Cherry tree hover ruffle ─────────────────────────
      const tree = document.getElementById("cherry-tree");
      if (tree) {
        const blossoms = tree.querySelectorAll("circle");
        tree.addEventListener("mouseenter", () => {
          gsap.to(blossoms, {
            y: () => gsap.utils.random(-4, 4),
            x: () => gsap.utils.random(-3, 3),
            opacity: () => gsap.utils.random(0.5, 0.9),
            duration: 0.4,
            stagger: 0.05,
            ease: "power1.inOut",
          });
        });
        tree.addEventListener("mouseleave", () => {
          gsap.to(blossoms, {
            y: 0, x: 0,
            duration: 0.6,
            stagger: 0.04,
            ease: "elastic.out(1, 0.5)",
          });
        });
      }
    }

    init().catch(console.error);

    return () => {
      if (gsapModule) {
        // cleanup ScrollTrigger instances
        import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
          ScrollTrigger.getAll().forEach((t) => t.kill());
        });
      }
    };
  }, []);

  return null;
}

// ── Petal factory ─────────────────────────────────────────────
function spawnPetals(gsap: typeof import("gsap").gsap, container: HTMLElement) {
  const PETAL_COUNT = 18;

  for (let i = 0; i < PETAL_COUNT; i++) {
    const petal = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    petal.setAttribute("width", "12");
    petal.setAttribute("height", "18");
    petal.setAttribute("viewBox", "0 0 12 18");
    petal.setAttribute("aria-hidden", "true");
    petal.style.position = "absolute";
    petal.style.pointerEvents = "none";

    const ellipse = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    ellipse.setAttribute("cx", "6");
    ellipse.setAttribute("cy", "9");
    ellipse.setAttribute("rx", "5");
    ellipse.setAttribute("ry", "8");
    ellipse.setAttribute("fill", "#C9969A");
    ellipse.setAttribute("opacity", String(0.4 + Math.random() * 0.35));
    petal.appendChild(ellipse);
    container.appendChild(petal);

    const startX = Math.random() * window.innerWidth;
    const delay = Math.random() * 6;
    const duration = 6 + Math.random() * 8;
    const drift = (Math.random() - 0.5) * 200;
    const rotation = Math.random() * 360;

    gsap.set(petal, {
      x: startX,
      y: -30,
      rotation,
      opacity: 0,
    });

    gsap.to(petal, {
      y: window.innerHeight + 40,
      x: `+=${drift}`,
      rotation: rotation + (Math.random() - 0.5) * 180,
      opacity: 1,
      duration,
      delay,
      ease: "none",
      repeat: -1,
      repeatDelay: Math.random() * 4,
      onRepeat() {
        gsap.set(petal, {
          x: Math.random() * window.innerWidth,
          y: -30,
          rotation: Math.random() * 360,
          opacity: 0,
        });
      },
    });

    // Gentle sway
    gsap.to(petal, {
      x: `+=${(Math.random() - 0.5) * 60}`,
      duration: 2 + Math.random() * 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay,
    });
  }
}
