'use client';

import { useEffect, useRef } from "react";

/**
 * AegeanShader — fluid-plasma effect for the deepsea (Reservation) panel.
 *
 * Recreates the "Grow AI" hero look: an organic, glossy blue fluid shape
 * that flows and morphs continuously across the dark panel, like liquid
 * metal or plasma. Mouse position gently attracts the fluid.
 *
 * Implementation:
 *   - Several "blob" sources, each with a center that drifts on a slow
 *     Lissajous path and a radius that pulses.
 *   - For every pixel on a downsampled grid, sum the influences of all
 *     blobs; threshold into an alpha mask. This is the classic metaball
 *     technique — produces smooth, organic, merging shapes.
 *   - Fill the mask with a vertical gradient (deep navy at bottom ->
 *     bright cyan at top) and overlay a thin white highlight along the
 *     top edge of the shape for the glossy sheen.
 *
 * Respects prefers-reduced-motion (renders a single static frame).
 */

interface Blob {
  cx: number;
  cy: number;
  r: number;
  baseR: number;
  // Lissajous drift params
  ax: number;
  ay: number;
  fx: number;
  fy: number;
  phaseX: number;
  phaseY: number;
  speed: number;
  // Radius pulse
  pulseAmp: number;
  pulseSpeed: number;
  pulsePhase: number;
}

interface MouseState {
  x: number;
  y: number;
  active: number; // 0..1
}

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

    // 5 drifting metaballs with different drift paths + sizes.
    // Together they merge into one organic, morphing fluid shape.
    let blobs: Blob[] = [];

    const seedBlobs = () => {
      blobs = [
        {
          cx: width * 0.3,
          cy: height * 0.55,
          r: 0, baseR: Math.min(width, height) * 0.32,
          ax: width * 0.25, ay: height * 0.18,
          fx: 0.7, fy: 1.1,
          phaseX: 0, phaseY: Math.PI / 3,
          speed: 0.00012,
          pulseAmp: 0.18, pulseSpeed: 0.0006, pulsePhase: 0,
        },
        {
          cx: width * 0.7,
          cy: height * 0.5,
          r: 0, baseR: Math.min(width, height) * 0.28,
          ax: width * 0.28, ay: height * 0.22,
          fx: 1.3, fy: 0.9,
          phaseX: Math.PI / 2, phaseY: Math.PI / 5,
          speed: 0.00015,
          pulseAmp: 0.22, pulseSpeed: 0.0008, pulsePhase: Math.PI / 2,
        },
        {
          cx: width * 0.5,
          cy: height * 0.6,
          r: 0, baseR: Math.min(width, height) * 0.24,
          ax: width * 0.3, ay: height * 0.16,
          fx: 0.9, fy: 1.4,
          phaseX: Math.PI, phaseY: 0,
          speed: 0.0001,
          pulseAmp: 0.15, pulseSpeed: 0.0007, pulsePhase: Math.PI,
        },
        {
          cx: width * 0.2,
          cy: height * 0.45,
          r: 0, baseR: Math.min(width, height) * 0.18,
          ax: width * 0.18, ay: height * 0.14,
          fx: 1.6, fy: 0.7,
          phaseX: Math.PI / 4, phaseY: Math.PI / 2,
          speed: 0.00018,
          pulseAmp: 0.25, pulseSpeed: 0.001, pulsePhase: Math.PI / 4,
        },
        {
          cx: width * 0.85,
          cy: height * 0.65,
          r: 0, baseR: Math.min(width, height) * 0.2,
          ax: width * 0.2, ay: height * 0.18,
          fx: 0.8, fy: 1.2,
          phaseX: Math.PI * 1.2, phaseY: Math.PI / 6,
          speed: 0.00014,
          pulseAmp: 0.2, pulseSpeed: 0.0009, pulsePhase: Math.PI * 1.5,
        },
      ];
    };

    // Offscreen canvas for the metaball mask — much cheaper than
    // sampling per-pixel on the main canvas.
    const off = document.createElement("canvas");
    const offCtx = off.getContext("2d");
    if (!offCtx) return;

    // Resolution of the mask grid. Lower = cheaper but softer edges.
    // We render at half-res and let the upscaling blur soften edges.
    const MASK_SCALE = 0.4;

    let maskW = 0;
    let maskH = 0;
    let maskImage: ImageData | null = null;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      maskW = Math.max(2, Math.floor(width * MASK_SCALE));
      maskH = Math.max(2, Math.floor(height * MASK_SCALE));
      off.width = maskW;
      off.height = maskH;
      maskImage = offCtx.createImageData(maskW, maskH);

      seedBlobs();
    };

    // Compute the metaball mask into `maskImage`.
    // For each pixel: sum (r_i^2 / d_i^2) over all blobs. Where the
    // sum exceeds 1, we're inside the merged fluid shape.
    const computeMask = (t: number) => {
      if (!maskImage) return;
      const data = maskImage.data;

      // Pre-compute blob positions + radii for this frame
      const live: { x: number; y: number; r2: number }[] = blobs.map((b) => {
        const x =
          width * 0.5 + b.ax * Math.sin(t * b.speed * b.fx * 1000 + b.phaseX);
        const y =
          height * 0.5 + b.ay * Math.cos(t * b.speed * b.fy * 1000 + b.phaseY);
        const pulse = 1 + b.pulseAmp * Math.sin(t * b.pulseSpeed + b.pulsePhase);
        const r = b.baseR * pulse;
        return { x, y, r2: r * r };
      });

      // Mouse adds a soft "attractor" blob where the cursor is —
      // gently pulls the fluid towards it.
      if (mouse.active > 0.05) {
        const mr = Math.min(width, height) * 0.18 * mouse.active;
        live.push({ x: mouse.x, y: mouse.y, r2: mr * mr });
      }

      const sx = width / maskW;
      const sy = height / maskH;
      let p = 0;
      for (let my = 0; my < maskH; my++) {
        const y = my * sy;
        for (let mx = 0; mx < maskW; mx++) {
          const x = mx * sx;
          let sum = 0;
          for (const b of live) {
            const dx = x - b.x;
            const dy = y - b.y;
            const d2 = dx * dx + dy * dy + 0.0001;
            sum += b.r2 / d2;
          }

          // Inside the fluid shape?
          if (sum > 1) {
            // Soft edge: fade in over a small range above 1
            const edge = Math.min(1, (sum - 1) / 0.6);
            // alpha
            data[p + 3] = Math.round(255 * edge);
            // We'll fill RGB in the main pass via gradient source-over.
            // For now store a flat white — it gets tinted by the gradient
            // when we draw the mask through a gradient fillStyle.
            data[p] = 255;
            data[p + 1] = 255;
            data[p + 2] = 255;
          } else {
            data[p + 3] = 0;
          }
          p += 4;
        }
      }
      offCtx.putImageData(maskImage, 0, 0);
    };

    // Background gradient mesh (subtle, slow)
    let meshPhase = 0;
    const drawMesh = () => {
      const g = ctx.createLinearGradient(0, 0, 0, height);
      g.addColorStop(0, "#0a1f33");
      g.addColorStop(1, "#06182e");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);

      // Subtle lemon glow in a corner for warmth
      const r1x = width * (0.85 + 0.05 * Math.sin(meshPhase * 0.4));
      const r1y = height * (0.15 + 0.05 * Math.cos(meshPhase * 0.5));
      const g2 = ctx.createRadialGradient(
        r1x, r1y, 0,
        r1x, r1y, Math.max(width, height) * 0.45
      );
      g2.addColorStop(0, "rgba(244, 201, 93, 0.08)");
      g2.addColorStop(1, "rgba(244, 201, 93, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);
    };

    // Draw the fluid shape with a glossy vertical gradient
    const drawFluid = () => {
      if (!maskImage) return;

      // 1. Draw the mask stretched to full canvas size, but tint it
      //    using a vertical gradient as the fillStyle.
      //    Trick: draw the mask to the off-canvas (already done in
      //    computeMask), then use it as a source-over image with
      //    'source-in' compositing to clip a full gradient fill.
      ctx.save();
      // Use an offscreen path: draw the upscaled mask, then fill gradient
      // with source-in.
      // To keep things efficient, we use a separate offscreen canvas
      // where we paint the gradient only inside the mask.
      // (off-canvas already contains the white mask in 'off'.)

      // Step A: paint gradient onto a second offscreen canvas using
      // the mask as clip.
      // We'll reuse `off` by drawing gradient onto a temp canvas and
      // using destination-in with the mask.
      const tmp = document.createElement("canvas");
      tmp.width = width;
      tmp.height = height;
      const tctx = tmp.getContext("2d");
      if (!tctx) {
        ctx.restore();
        return;
      }

      // Glossy vertical gradient: deep navy bottom -> bright cyan top
      const grad = tctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, "#5fd5ff"); // bright cyan top edge
      grad.addColorStop(0.25, "#1ba6e8");
      grad.addColorStop(0.55, "#0a6ec1");
      grad.addColorStop(1, "#042b4f"); // deep navy bottom
      tctx.fillStyle = grad;
      tctx.fillRect(0, 0, width, height);

      // Use the mask as a clipping alpha
      tctx.globalCompositeOperation = "destination-in";
      tctx.drawImage(off, 0, 0, maskW, maskH, 0, 0, width, height);

      // Add a glossy white highlight on the top edge of the shape:
      // draw a soft horizontal white band, also clipped to the mask.
      tctx.globalCompositeOperation = "source-atop";
      const hl = tctx.createLinearGradient(0, 0, 0, height * 0.5);
      hl.addColorStop(0, "rgba(255, 255, 255, 0.45)");
      hl.addColorStop(0.4, "rgba(255, 255, 255, 0.12)");
      hl.addColorStop(1, "rgba(255, 255, 255, 0)");
      tctx.fillStyle = hl;
      tctx.fillRect(0, 0, width, height * 0.5);

      // Composite the fluid onto the main canvas with some transparency
      // so the deep background shows through and the panel remains dark.
      ctx.globalAlpha = 0.85;
      ctx.drawImage(tmp, 0, 0);
      ctx.globalAlpha = 1;
      ctx.restore();
    };

    let lastTs = performance.now();
    const step = (ts: number) => {
      const dt = Math.min(48, ts - lastTs);
      lastTs = ts;
      mouse.active *= 0.97;

      ctx.clearRect(0, 0, width, height);
      meshPhase += 0.003;

      drawMesh();
      computeMask(ts);
      drawFluid();

      rafRef.current = requestAnimationFrame(step);
    };

    const renderStatic = () => {
      ctx.clearRect(0, 0, width, height);
      drawMesh();
      computeMask(0);
      drawFluid();
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < -100 || y < -100 || x > width + 100 || y > height + 100) return;
      mouse.x = x;
      mouse.y = y;
      mouse.active = Math.min(1, mouse.active + 0.2);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    if (prefersReduced) {
      renderStatic();
    } else {
      rafRef.current = requestAnimationFrame(step);
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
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
