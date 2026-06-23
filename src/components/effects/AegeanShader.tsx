'use client';

import { useEffect, useRef } from "react";

/**
 * AegeanShader — interactive water surface for the deepsea (Reservation)
 * section.
 *
 * Effect: the dark blue panel behaves like the surface of the Aegean
 * at night. When the cursor moves across it, concentric ripple waves
 * expand outward from each mouse position (think of dragging your
 * finger across still water). Ambient wave bands always run slowly
 * in the background so the surface is never fully still.
 *
 * Implementation notes:
 *   - Rendered on a <canvas> via requestAnimationFrame, GPU-friendly.
 *   - Each ripple has: origin (x,y), age, maxRadius, stroke alpha that
 *     fades as the ripple expands.
 *   - Up to 40 ripples alive at once — older ones are pruned.
 *   - A new ripple is spawned every time the cursor moves more than
 *     ~14px, so slow drags leave a smooth trail of waves.
 *   - Respects prefers-reduced-motion: renders one static ambient
 *     frame and skips the animation loop.
 */

interface Ripple {
  x: number;
  y: number;
  age: number; // ms since birth
  maxRadius: number;
  hue: "lemon" | "aegean";
}

interface Band {
  y: number;
  amp: number;
  len: number;
  speed: number;
  phase: number;
  alpha: number;
}

const LEMON = "244, 201, 93"; // #f4c95d
const AEGEAN = "20, 92, 158"; // #145c9e
const FOAM = "220, 240, 255"; // soft foam highlight

export default function AegeanShader() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const ripples: Ripple[] = [];
    const bands: Band[] = [];

    // Last mouse position — we only spawn a new ripple if the cursor
    // moved more than this many px from the previous spawn point,
    // otherwise we'd flood the surface with thousands of ripples.
    let lastSpawnX = -9999;
    let lastSpawnY = -9999;
    const SPAWN_THRESHOLD = 14;

    const seedBands = () => {
      bands.length = 0;
      const count = 6;
      for (let i = 0; i < count; i++) {
        bands.push({
          y: (height / (count + 1)) * (i + 1),
          amp: 6 + Math.random() * 8,
          len: 180 + Math.random() * 220,
          speed: 0.04 + Math.random() * 0.05,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.045 + Math.random() * 0.05,
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedBands();
    };

    // --- Background: subtle gradient mesh that breathes slowly ---
    let meshPhase = 0;
    const drawMesh = () => {
      const r1x = width * (0.3 + 0.08 * Math.sin(meshPhase * 0.5));
      const r1y = height * (0.4 + 0.07 * Math.cos(meshPhase * 0.4));
      const r2x = width * (0.72 + 0.07 * Math.cos(meshPhase * 0.35));
      const r2y = height * (0.68 + 0.08 * Math.sin(meshPhase * 0.5));

      const g1 = ctx.createRadialGradient(
        r1x, r1y, 0,
        r1x, r1y, Math.max(width, height) * 0.55
      );
      g1.addColorStop(0, `rgba(${LEMON}, 0.08)`);
      g1.addColorStop(1, `rgba(${LEMON}, 0)`);
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(
        r2x, r2y, 0,
        r2x, r2y, Math.max(width, height) * 0.5
      );
      g2.addColorStop(0, `rgba(${AEGEAN}, 0.22)`);
      g2.addColorStop(1, `rgba(${AEGEAN}, 0)`);
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);
    };

    // --- Ambient horizontal wave bands (slow constant motion) ---
    const drawBands = (dt: number) => {
      ctx.lineWidth = 1.2;
      for (const b of bands) {
        b.phase += b.speed * dt * 0.06;
        ctx.beginPath();
        ctx.moveTo(0, b.y);
        for (let x = 0; x <= width; x += 6) {
          const y = b.y + Math.sin((x + b.phase * b.len) / b.len) * b.amp;
          ctx.lineTo(x, y);
        }
        // Soft double stroke for a "wave on water" look
        ctx.strokeStyle = `rgba(${FOAM}, ${b.alpha})`;
        ctx.stroke();
        ctx.strokeStyle = `rgba(${LEMON}, ${b.alpha * 0.5})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
        ctx.lineWidth = 1.2;
      }
    };

    // --- Ripples: concentric expanding circles from mouse trail ---
    const drawRipples = (dt: number) => {
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.age += dt;

        // Expanding radius — slows down as it grows (like real water)
        const t = r.age / 1400; // 1.4s lifetime
        if (t >= 1) {
          ripples.splice(i, 1);
          continue;
        }
        const radius = r.maxRadius * (1 - Math.pow(1 - t, 3)); // easeOutCubic
        const alpha = (1 - t) * 0.45;

        const color = r.hue === "lemon" ? LEMON : FOAM;

        // Three nested rings for a richer "wave front" feel
        ctx.beginPath();
        ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${color}, ${alpha})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(r.x, r.y, radius * 0.7, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${color}, ${alpha * 0.55})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(r.x, r.y, radius * 0.42, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${color}, ${alpha * 0.3})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    };

    let lastTs = performance.now();
    const step = (ts: number) => {
      const dt = Math.min(48, ts - lastTs); // clamp to avoid huge jumps
      lastTs = ts;

      ctx.clearRect(0, 0, width, height);
      meshPhase += 0.004;

      drawMesh();
      drawBands(dt);
      drawRipples(dt);

      rafRef.current = requestAnimationFrame(step);
    };

    const renderStatic = () => {
      ctx.clearRect(0, 0, width, height);
      drawMesh();
      drawBands(0);
      // A few preset ripples frozen mid-expansion, so even reduced-motion
      // users get a sense of "this is water"
      const presets: Ripple[] = [
        { x: width * 0.25, y: height * 0.35, age: 400, maxRadius: 110, hue: "lemon" },
        { x: width * 0.7, y: height * 0.6, age: 700, maxRadius: 90, hue: "foam" },
      ];
      // Replace drawRipples loop inline:
      for (const r of presets) {
        const t = r.age / 1400;
        const radius = r.maxRadius * (1 - Math.pow(1 - t, 3));
        const alpha = (1 - t) * 0.35;
        const color = r.hue === "lemon" ? LEMON : FOAM;
        ctx.beginPath();
        ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${color}, ${alpha})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    };

    // --- Mouse tracking: spawn ripples on cursor movement ---
    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > width || y > height) return;

      const dx = x - lastSpawnX;
      const dy = y - lastSpawnY;
      if (Math.hypot(dx, dy) < SPAWN_THRESHOLD) return;

      lastSpawnX = x;
      lastSpawnY = y;

      // Alternate ripple hues for visual variety as the cursor moves
      ripples.push({
        x,
        y,
        age: 0,
        maxRadius: 90 + Math.random() * 50,
        hue: Math.random() > 0.5 ? "lemon" : "foam",
      });

      // Cap ripple count — prune oldest
      if (ripples.length > 40) ripples.splice(0, ripples.length - 40);
    };

    // Spawn a ripple on click too — feels like dropping a stone
    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > width || y > height) return;
      ripples.push({
        x,
        y,
        age: 0,
        maxRadius: 160,
        hue: "lemon",
      });
      // Add a smaller inner foam ripple for richness
      ripples.push({
        x,
        y,
        age: 80,
        maxRadius: 90,
        hue: "foam",
      });
      if (ripples.length > 40) ripples.splice(0, ripples.length - 40);
    };

    resize();
    window.addEventListener("resize", resize);

    // Listen on window so we catch movement across the whole section,
    // not just on the canvas itself (canvas is pointer-events:none).
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("click", onClick, { passive: true });

    if (prefersReduced) {
      renderStatic();
    } else {
      rafRef.current = requestAnimationFrame(step);
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("click", onClick);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{ zIndex: 0 }}
    />
  );
}
