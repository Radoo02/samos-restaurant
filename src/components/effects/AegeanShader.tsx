'use client';

import { useEffect, useRef } from "react";

/**
 * AegeanShader — magnetic glossy shape for the deepsea (Reservation) panel.
 *
 * Behaviour the user asked for:
 *   1. STATIC at rest — when the cursor is elsewhere, the shape sits
 *      quietly in its resting position. No drifting, no morphing, no
 *      ambient animation. Just a calm glossy blue shape.
 *   2. MAGNETIC on hover — when the cursor enters the panel, the shape
 *      smoothly rises UP towards the cursor (vertical magnetic pull).
 *      The horizontal position does NOT follow the cursor (it stays
 *      centered), only the vertical position lifts.
 *   3. GLOSSY — vertical gradient (deep navy -> mid blue -> bright cyan
 *      top edge) with a white highlight along the top for the metallic
 *      sheen.
 *   4. SMOOTH — easeOutCubic + lerp so the rise and fall feel premium,
 *      never abrupt.
 *
 * Implementation:
 *   - A single SVG-like fluid shape rendered on a <canvas> using a
 *     radial-gradient mask (cheaper than metaballs since the shape
 *     doesn't morph).
 *   - The shape's vertical offset lerps towards a target that depends
 *     on the cursor's Y position relative to the panel center.
 *   - When the cursor leaves, target = 0 and the shape settles back.
 */

interface MouseState {
  x: number; // cursor X relative to canvas
  y: number; // cursor Y relative to canvas
  inside: boolean; // is the cursor currently over the panel?
}

const LEMON = "244, 201, 93";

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

    const mouse: MouseState = { x: 0, y: 0, inside: false };

    // Current and target vertical offset of the shape (in px).
    // The shape's resting position is centered; the cursor pulls it up
    // by up to ~25% of the panel height.
    let currentY = 0;
    let targetY = 0;
    // Max lift in px when the cursor is at the very top of the panel.
    const MAX_LIFT_RATIO = 0.28; // 28% of panel height

    // Slight horizontal lean towards the cursor for a more "magnetic"
    // feel — the shape tilts subtly rather than just translating up.
    let currentTilt = 0;
    let targetTilt = 0;

    // Shape parameters (computed on resize). The shape is an organic
    // blob with a fixed outline — it does NOT morph, only translates.
    let shapeRadius = 0;
    let shapeCenterX = 0;
    let shapeRestY = 0; // resting Y position

    // Pre-rendered offscreen shape mask — we render once on resize
    // and just translate it each frame. Much cheaper than re-drawing
    // the gradient + mask every frame.
    const off = document.createElement("canvas");
    const offCtx = off.getContext("2d");
    if (!offCtx) return;

    const renderShapeToOffscreen = () => {
      // Make the offscreen canvas slightly larger than the visible area
      // so that the lift never reveals empty edges.
      const margin = Math.max(80, height * MAX_LIFT_RATIO + 40);
      off.width = Math.floor(width * dpr);
      off.height = Math.floor((height + margin * 2) * dpr);
      offCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      offCtx.clearRect(0, 0, width, height + margin * 2);

      // We'll paint the shape at vertical position `margin` inside the
      // offscreen canvas so it has room to move up without clipping.
      const cx = width / 2;
      const cy = margin + shapeRestY;

      // Build the shape as an organic blob: a circle with a few sinusoidal
      // perturbations on the outline. Fixed outline (no morphing).
      const points = 64;
      const baseR = shapeRadius;
      // Pre-computed perturbation multipliers — fixed, so the shape
      // outline never changes.
      const perturbations = [
        { freq: 2, amp: 0.08, phase: 0 },
        { freq: 3, amp: 0.05, phase: 1.1 },
        { freq: 5, amp: 0.03, phase: 2.3 },
      ];

      offCtx.beginPath();
      for (let i = 0; i <= points; i++) {
        const angle = (i / points) * Math.PI * 2;
        let r = baseR;
        for (const p of perturbations) {
          r += baseR * p.amp * Math.sin(angle * p.freq + p.phase);
        }
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        if (i === 0) offCtx.moveTo(x, y);
        else offCtx.lineTo(x, y);
      }
      offCtx.closePath();

      // Fill with glossy vertical gradient
      const grad = offCtx.createLinearGradient(
        0,
        cy - baseR,
        0,
        cy + baseR
      );
      grad.addColorStop(0, "#7ee0ff"); // bright cyan top edge
      grad.addColorStop(0.2, "#2bb6ee");
      grad.addColorStop(0.55, "#0e74c4");
      grad.addColorStop(1, "#052e52"); // deep navy bottom
      offCtx.fillStyle = grad;
      offCtx.fill();

      // White highlight on the top edge — clip to the shape path,
      // then paint a soft white band across the top.
      offCtx.save();
      offCtx.clip();
      const hl = offCtx.createLinearGradient(
        0,
        cy - baseR,
        0,
        cy - baseR * 0.1
      );
      hl.addColorStop(0, "rgba(255, 255, 255, 0.55)");
      hl.addColorStop(0.6, "rgba(255, 255, 255, 0.15)");
      hl.addColorStop(1, "rgba(255, 255, 255, 0)");
      offCtx.fillStyle = hl;
      offCtx.fillRect(cx - baseR * 1.2, cy - baseR, baseR * 2.4, baseR * 0.9);

      // Tiny inner glow near the very top for the "polished metal" look
      const glow = offCtx.createRadialGradient(
        cx, cy - baseR * 0.5, 0,
        cx, cy - baseR * 0.5, baseR * 0.6
      );
      glow.addColorStop(0, "rgba(255, 255, 255, 0.25)");
      glow.addColorStop(1, "rgba(255, 255, 255, 0)");
      offCtx.fillStyle = glow;
      offCtx.fillRect(cx - baseR, cy - baseR, baseR * 2, baseR);
      offCtx.restore();
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Shape: large enough to be a presence, small enough to feel
      // like a discrete glossy object the cursor can "lift".
      shapeRadius = Math.min(width * 0.32, height * 0.42);
      shapeCenterX = width / 2;
      shapeRestY = height * 0.55;

      renderShapeToOffscreen();
    };

    // Background — flat deep navy with a very subtle warm corner glow.
    // (Static, no breathing — the user wanted the surface calm at rest.)
    const drawBackground = () => {
      const g = ctx.createLinearGradient(0, 0, 0, height);
      g.addColorStop(0, "#0a1f33");
      g.addColorStop(1, "#06182e");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);

      // Faint lemon glow in the top-right corner for warmth
      const r1x = width * 0.88;
      const r1y = height * 0.12;
      const g2 = ctx.createRadialGradient(
        r1x, r1y, 0,
        r1x, r1y, Math.max(width, height) * 0.4
      );
      g2.addColorStop(0, `rgba(${LEMON}, 0.06)`);
      g2.addColorStop(1, `rgba(${LEMON}, 0)`);
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);
    };

    let lastTs = performance.now();
    const step = (ts: number) => {
      const dt = Math.min(48, ts - lastTs);
      lastTs = ts;

      // Smoothly lerp current towards target (frame-rate independent).
      // Slower lerp = more "weighty" magnetic feel.
      const lerpFactor = 1 - Math.pow(0.001, dt / 1000); // ~1s time constant
      currentY += (targetY - currentY) * lerpFactor;
      currentTilt += (targetTilt - currentTilt) * lerpFactor;

      ctx.clearRect(0, 0, width, height);
      drawBackground();

      // Draw the pre-rendered shape, translated up by currentY.
      // The offscreen canvas has top margin so we offset accordingly.
      const margin = Math.max(80, height * MAX_LIFT_RATIO + 40);
      ctx.save();
      // Slight horizontal tilt based on cursor X (subtle, premium feel)
      const tiltDeg = currentTilt * 6; // max 6 degrees
      ctx.translate(shapeCenterX, shapeRestY - currentY + margin);
      ctx.rotate((tiltDeg * Math.PI) / 180);
      ctx.translate(-shapeCenterX, -(shapeRestY + margin));
      ctx.globalAlpha = 0.95;
      ctx.drawImage(off, 0, 0, width, height + margin * 2);
      ctx.restore();

      rafRef.current = requestAnimationFrame(step);
    };

    const renderStatic = () => {
      ctx.clearRect(0, 0, width, height);
      drawBackground();
      const margin = Math.max(80, height * MAX_LIFT_RATIO + 40);
      ctx.globalAlpha = 0.95;
      ctx.drawImage(off, 0, 0, width, height + margin * 2);
      ctx.globalAlpha = 1;
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > width || y > height) {
        if (mouse.inside) {
          mouse.inside = false;
          targetY = 0;
          targetTilt = 0;
        }
        return;
      }
      mouse.x = x;
      mouse.y = y;
      if (!mouse.inside) mouse.inside = true;

      // Magnetic lift: when the cursor is at the top of the panel,
      // the shape rises by MAX_LIFT_RATIO * height. When the cursor
      // is at the bottom, the shape barely lifts (or even dips slightly).
      const normY = 1 - (y / height); // 0 at bottom, 1 at top
      targetY = normY * height * MAX_LIFT_RATIO;

      // Subtle horizontal tilt: cursor on the left tilts the shape
      // slightly leftwards, cursor on the right tilts it rightwards.
      const normX = (x / width) * 2 - 1; // -1 .. 1
      targetTilt = normX;
    };

    const onMouseLeave = () => {
      mouse.inside = false;
      targetY = 0;
      targetTilt = 0;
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
