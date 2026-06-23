'use client';

import { useEffect, useRef } from "react";

/**
 * AegeanShader — "Motion Trails" effect inspired by Spline.
 *
 * Multiple curved flowing spline lines undulate organically across the
 * dark panel, leaving a glowing trail behind them. Cyan-to-blue gradient
 * strokes with additive blending create the soft glow typical of motion
 * trail / flowing energy effects.
 *
 * Mouse subtly influences the wave amplitude (gentle bulge), but the
 * motion is primarily ambient and continuous — the surface is never
 * static.
 *
 * Respects prefers-reduced-motion (renders a single static frame).
 */

interface SplineLine {
  baseY: number; // baseline Y position (fraction of height)
  amp: number; // wave amplitude
  len: number; // wavelength
  speed: number; // phase advance speed
  phase: number; // current phase
  thickness: number;
  hueShift: number; // 0..1, where 0 = cyan, 1 = deep blue
  alpha: number;
}

interface MouseState {
  x: number;
  y: number;
  active: number; // 0..1
}

const CYAN = [0, 212, 255]; // #00d4ff
const BLUE = [0, 153, 255]; // #0099ff
const DEEP = [10, 60, 130]; // #0a3c82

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

    let lines: SplineLine[] = [];

    const seedLines = () => {
      lines = [];
      const count = 14; // 14 flowing lines stacked vertically
      for (let i = 0; i < count; i++) {
        const t = i / (count - 1); // 0..1
        lines.push({
          baseY: 0.15 + t * 0.7, // spread across the panel
          amp: 18 + Math.random() * 22,
          len: 280 + Math.random() * 220,
          speed: 0.0003 + Math.random() * 0.0006,
          phase: Math.random() * Math.PI * 2,
          thickness: 1 + Math.random() * 1.6,
          hueShift: t, // top lines = cyan, bottom = deep blue
          alpha: 0.45 + Math.random() * 0.35,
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
      seedLines();
    };

    // Sample the Y position of a line at horizontal X, including
    // mouse bulge contribution.
    const sampleY = (line: SplineLine, x: number, t: number) => {
      // Two overlapping sines for organic non-repeating motion
      let y = line.baseY * height;
      y += Math.sin((x / line.len) * Math.PI * 2 + t * line.speed * 1000 + line.phase) * line.amp;
      y += Math.sin((x / (line.len * 0.6)) * Math.PI * 2 + t * line.speed * 700 + line.phase * 1.3) * line.amp * 0.45;

      // Mouse bulge: lift lines near the cursor
      if (mouse.active > 0.05) {
        const dx = x - mouse.x;
        const lineY = y;
        const dy = lineY - mouse.y;
        const dist2 = dx * dx + dy * dy;
        const sigma2 = 220 * 220;
        const bulge = Math.exp(-dist2 / (2 * sigma2)) * 30 * mouse.active;
        y -= bulge; // lift upward (negative Y)
      }

      return y;
    };

    // Linear interpolation between two RGB triples
    const lerpColor = (a: number[], b: number[], t: number) => [
      Math.round(a[0] + (b[0] - a[0]) * t),
      Math.round(a[1] + (b[1] - a[1]) * t),
      Math.round(a[2] + (b[2] - a[2]) * t),
    ];

    // Background: deep dark navy, almost black
    const drawBackground = () => {
      const g = ctx.createLinearGradient(0, 0, 0, height);
      g.addColorStop(0, "#06121f");
      g.addColorStop(0.5, "#04101c");
      g.addColorStop(1, "#020912");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);

      // Subtle radial glow from top-center for depth
      const cx = width * 0.5;
      const cy = height * 0.4;
      const r = Math.max(width, height) * 0.6;
      const g2 = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g2.addColorStop(0, "rgba(0, 100, 180, 0.15)");
      g2.addColorStop(1, "rgba(0, 100, 180, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);
    };

    // Draw one flowing line with its glow + gradient stroke.
    // Uses two passes: a wide blurred glow underneath + a crisp stroke on top.
    const drawLine = (line: SplineLine, t: number) => {
      const points: { x: number; y: number }[] = [];
      const step = 6;
      for (let x = -20; x <= width + 20; x += step) {
        points.push({ x, y: sampleY(line, x, t) });
      }

      // Compute stroke color from hueShift (cyan -> blue -> deep)
      let color: number[];
      if (line.hueShift < 0.5) {
        color = lerpColor(CYAN, BLUE, line.hueShift * 2);
      } else {
        color = lerpColor(BLUE, DEEP, (line.hueShift - 0.5) * 2);
      }
      const colorStr = `${color[0]}, ${color[1]}, ${color[2]}`;

      // Pass 1: wide blurred glow underneath
      ctx.save();
      ctx.shadowColor = `rgba(${colorStr}, 0.85)`;
      ctx.shadowBlur = 18;
      ctx.strokeStyle = `rgba(${colorStr}, ${line.alpha * 0.7})`;
      ctx.lineWidth = line.thickness * 1.4;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      points.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.stroke();
      ctx.restore();

      // Pass 2: crisp bright core on top (no shadow)
      ctx.save();
      ctx.strokeStyle = `rgba(255, 255, 255, ${line.alpha * 0.5})`;
      ctx.lineWidth = line.thickness * 0.55;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      points.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.stroke();
      ctx.restore();
    };

    // Draw all lines with additive blending so overlapping trails
    // brighten — this is what gives the "motion trails" glow feel.
    const drawAllLines = (t: number) => {
      ctx.save();
      ctx.globalCompositeOperation = "lighter"; // additive
      for (const line of lines) {
        drawLine(line, t);
      }
      ctx.restore();
    };

    let lastTs = performance.now();
    const step = (ts: number) => {
      const dt = Math.min(48, ts - lastTs);
      lastTs = ts;
      mouse.active *= 0.96;

      ctx.clearRect(0, 0, width, height);
      drawBackground();
      drawAllLines(ts);

      rafRef.current = requestAnimationFrame(step);
    };

    const renderStatic = () => {
      ctx.clearRect(0, 0, width, height);
      drawBackground();
      drawAllLines(0);
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < -100 || y < -100 || x > width + 100 || y > height + 100) return;
      mouse.x = x;
      mouse.y = y;
      mouse.active = Math.min(1, mouse.active + 0.18);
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
