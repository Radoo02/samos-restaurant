'use client';

import { useEffect, useRef } from "react";

/**
 * AegeanShader — flowing fabric / water-surface effect for the deepsea
 * (Reservation) panel.
 *
 * The panel behaves like a piece of silk suspended in the wind, or like
 * the surface of the sea seen from above: a continuous displacement
 * field where multiple overlapping sine waves drift across the surface,
 * and the cursor gently nudges the wave amplitude as it moves (like a
 * hand brushing over fabric).
 *
 * NO concentric ripple rings. NO discrete circles. Just continuous,
 * soft, undulating motion.
 *
 * Implementation: each frame we draw a grid of vertical "ribbons"
 * (thin columns), and for each ribbon we offset its top/bottom Y by a
 * sum of sines whose phases advance over time. The mouse position
 * contributes a small Gaussian bump to the amplitude so the surface
 * lifts softly where the cursor is, then settles back when it leaves.
 *
 * Rendered on a <canvas> via requestAnimationFrame. Respects
 * prefers-reduced-motion (renders a single static frame).
 */

interface MouseState {
  x: number;
  y: number;
  active: number; // 0..1 — how strongly the mouse is influencing the field
}

const LEMON = "244, 201, 93"; // #f4c95d
const AEGEAN = "20, 92, 158"; // #145c9e
const FOAM = "220, 240, 255";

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

    const mouse: MouseState = { x: 0, y: 0, active: 0 };

    // Wave layers — each contributes to the displacement field.
    // Different directions + speeds + wavelengths give the surface
    // a natural, non-repeating feel (like real wind on water).
    const waves = [
      { dir: 0.3, speed: 0.0008, len: 380, amp: 14 },
      { dir: 1.2, speed: 0.0011, len: 260, amp: 9 },
      { dir: -0.6, speed: 0.0006, len: 520, amp: 18 },
      { dir: 2.1, speed: 0.0014, len: 180, amp: 6 },
    ];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Sample the displacement field at (x, y, t)
    // Returns vertical offset in pixels.
    const sampleField = (x: number, y: number, t: number) => {
      let dy = 0;
      for (const w of waves) {
        // Project (x,y) onto the wave direction to get a 1D coordinate
        const proj = x * Math.cos(w.dir) + y * Math.sin(w.dir);
        dy += Math.sin((proj / w.len) * Math.PI * 2 + t * w.speed * 1000) * w.amp;
      }

      // Mouse contribution: a soft Gaussian bump that lifts the surface
      // near the cursor. Decays smoothly with distance.
      if (mouse.active > 0.01) {
        const dx = x - mouse.x;
        const dyy = y - mouse.y;
        const dist2 = dx * dx + dyy * dyy;
        // sigma=180 — wide enough to feel like fabric, not a stamp
        const bump = Math.exp(-dist2 / (2 * 180 * 180)) * 22 * mouse.active;
        dy += bump;
      }

      return dy;
    };

    // Background gradient mesh that breathes slowly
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

    // The main draw: render the flowing surface as stacked horizontal
    // contour lines. Each line is offset vertically by sampleField(),
    // producing a continuous undulating pattern that looks like wind
    // on fabric or water surface seen from above.
    const drawSurface = (t: number) => {
      const lineCount = 26;
      const step = height / lineCount;

      for (let i = 0; i < lineCount; i++) {
        const baseY = i * step + step / 2;

        // Two slightly offset strokes per line — foam + lemon tint —
        // for a richer "fabric sheen" feel.
        for (let pass = 0; pass < 2; pass++) {
          ctx.beginPath();
          const xOffset = pass === 0 ? 0 : 4;
          const color = pass === 0 ? FOAM : LEMON;
          const alpha = pass === 0 ? 0.07 : 0.05;

          for (let x = -20; x <= width + 20; x += 8) {
            const dy = sampleField(x, baseY, t);
            const y = baseY + dy;
            if (x === -20) ctx.moveTo(x + xOffset, y);
            else ctx.lineTo(x + xOffset, y);
          }
          ctx.strokeStyle = `rgba(${color}, ${alpha})`;
          ctx.lineWidth = pass === 0 ? 1.3 : 0.7;
          ctx.stroke();
        }
      }
    };

    let lastTs = performance.now();
    const step = (ts: number) => {
      const dt = Math.min(48, ts - lastTs);
      lastTs = ts;

      // Decay mouse influence slowly so the surface settles back
      // when the cursor stops or leaves the panel.
      mouse.active *= 0.985;

      ctx.clearRect(0, 0, width, height);
      meshPhase += 0.0035;

      drawMesh();
      drawSurface(ts);

      rafRef.current = requestAnimationFrame(step);
    };

    const renderStatic = () => {
      ctx.clearRect(0, 0, width, height);
      drawMesh();
      drawSurface(0);
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < -100 || y < -100 || x > width + 100 || y > height + 100) return;
      mouse.x = x;
      mouse.y = y;
      // Ramps up gently — moving the cursor quickly gives full influence,
      // stationary cursor lets it fade out.
      mouse.active = Math.min(1, mouse.active + 0.15);
    };

    const onMouseLeave = () => {
      // Let the influence decay naturally (handled in step loop)
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseout", onMouseLeave, { passive: true });

    if (prefersReduced) {
      renderStatic();
    } else {
      rafRef.current = requestAnimationFrame(step);
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseout", onMouseLeave);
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
