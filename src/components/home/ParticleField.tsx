"use client";

import { useEffect, useRef } from "react";

/**
 * Three.js light particle field — renders softly glowing botanical dust
 * behind the hero. Lazy-loads Three.js to keep initial bundle small.
 * Respects prefers-reduced-motion.
 */
export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Respect reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animFrameId: number;
    let cleanup: (() => void) | null = null;

    async function init() {
      const THREE = await import("three");

      const renderer = new THREE.WebGLRenderer({
        canvas: canvas!,
        alpha: true,
        antialias: false,
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(window.innerWidth, window.innerHeight);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
      camera.position.z = 5;

      // ── Particle geometry ──────────────────────────────
      const PARTICLE_COUNT = 280;
      const positions = new Float32Array(PARTICLE_COUNT * 3);
      const scales = new Float32Array(PARTICLE_COUNT);
      const speeds = new Float32Array(PARTICLE_COUNT);
      const offsets = new Float32Array(PARTICLE_COUNT);

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        positions[i * 3]     = (Math.random() - 0.5) * 14;  // x
        positions[i * 3 + 1] = (Math.random() - 0.5) * 8;   // y
        positions[i * 3 + 2] = (Math.random() - 0.5) * 4;   // z
        scales[i]  = Math.random() * 0.8 + 0.2;
        speeds[i]  = Math.random() * 0.0003 + 0.0001;
        offsets[i] = Math.random() * Math.PI * 2;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));

      // ── Soft circle texture ────────────────────────────
      const texCanvas = document.createElement("canvas");
      texCanvas.width = 32;
      texCanvas.height = 32;
      const ctx = texCanvas.getContext("2d")!;
      const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      gradient.addColorStop(0, "rgba(183,149,85,0.9)");
      gradient.addColorStop(0.4, "rgba(183,149,85,0.4)");
      gradient.addColorStop(1, "rgba(183,149,85,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 32, 32);
      const texture = new THREE.CanvasTexture(texCanvas);

      const mat = new THREE.PointsMaterial({
        size: 0.06,
        map: texture,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        opacity: 0.55,
        sizeAttenuation: true,
      });

      const particles = new THREE.Points(geo, mat);
      scene.add(particles);

      // ── Resize handler ─────────────────────────────────
      const onResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      window.addEventListener("resize", onResize, { passive: true });

      // ── Mouse parallax ─────────────────────────────────
      let mouseX = 0, mouseY = 0;
      const onMouse = (e: MouseEvent) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 0.5;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 0.5;
      };
      window.addEventListener("mousemove", onMouse, { passive: true });

      // ── Animate ────────────────────────────────────────
      let t = 0;
      function animate() {
        animFrameId = requestAnimationFrame(animate);
        t += 0.001;

        const posAttr = geo.attributes.position as import("three").BufferAttribute;
        for (let i = 0; i < PARTICLE_COUNT; i++) {
          // Gentle float
          posAttr.array[i * 3 + 1] =
            (positions[i * 3 + 1] + Math.sin(t * speeds[i] * 1000 + offsets[i]) * 0.3);
          posAttr.array[i * 3] =
            (positions[i * 3] + Math.cos(t * speeds[i] * 800 + offsets[i]) * 0.15);
        }
        posAttr.needsUpdate = true;

        // Slow camera drift following mouse
        camera.position.x += (mouseX * 0.3 - camera.position.x) * 0.02;
        camera.position.y += (-mouseY * 0.2 - camera.position.y) * 0.02;

        particles.rotation.y = t * 0.015;

        renderer.render(scene, camera);
      }
      animate();

      cleanup = () => {
        cancelAnimationFrame(animFrameId);
        window.removeEventListener("resize", onResize);
        window.removeEventListener("mousemove", onMouse);
        renderer.dispose();
        geo.dispose();
        mat.dispose();
        texture.dispose();
      };
    }

    init().catch(console.error);

    return () => {
      cleanup?.();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
      style={{ opacity: 0.6 }}
    />
  );
}
