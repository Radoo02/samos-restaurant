'use client';

import { useEffect, useRef } from "react";

/**
 * AegeanShader — Mercedes showroom panel (no central shape).
 *
 * Just a deep midnight-blue premium surface that looks like freshly
 * polished Mercedes G-Class car paint, with a slow spotlight sweeping
 * across it. No central blob, no organic shape — the entire panel IS
 * the glossy surface.
 *
 * Layers:
 *   1. Background: deep almost-black navy gradient (showroom shadow)
 *   2. Faint cool ceiling glow from the top
 *   3. Subtle vertical "lacquer" gradient giving the surface depth
 *      (slightly brighter at top, almost-black at bottom)
 *   4. Strong white specular highlight along the TOP EDGE of the panel
 *      — like the showroom light catching the top of a polished car
 *   5. Slow-moving vertical light streak sweeping left-to-right across
 *      the panel (the classic spotlight passing over lacquered metal)
 *   6. A subtle horizontal "horizon" reflection line in the upper third
 *      for that polished-floor premium feel
 *
 * Mouse adds a soft brightness bulge near the cursor — the surface
 * subtly brightens where you hover, like a hand near polished paint.
 */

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

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // --- Background: deep almost-black navy (showroom shadow) ---
    const drawBackground = () => {
      // Base vertical gradient — almost black with the faintest hint of blue
      const g = ctx.createLinearGradient(0, 0, 0, height);
      g.addColorStop(0, "#0a1b2e");   // faint midnight blue at top
      g.addColorStop(0.4, "#05101d"); // deep navy
      g.addColorStop(1, "#01070d");   // almost black at bottom
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);

      // Faint cool ceiling glow from top-center (showroom light)
      const cx = width * 0.5;
      const cy = height * 0.0;
      const r = Math.max(width, height) * 0.55;
      const g2 = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g2.addColorStop(0, "rgba(80, 140, 220, 0.16)");
      g2.addColorStop(1, "rgba(80, 140, 220, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);
    };

    // --- Specular highlight along the TOP edge of the panel ---
    // Like showroom light catching the top of a polished car.
    const drawTopHighlight = () => {
      const h = height * 0.18;
      const hl = ctx.createLinearGradient(0, 0, 0, h);
      hl.addColorStop(0, "rgba(255, 255, 255, 0.18)");
      hl.addColorStop(0.4, "rgba(200, 230, 255, 0.07)");
      hl.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = hl;
      ctx.fillRect(0, 0, width, h);

      // Thin bright ribbon at the very top edge
      const ribbon = ctx.createLinearGradient(0, 0, 0, 6);
      ribbon.addColorStop(0, "rgba(255, 255, 255, 0.45)");
      ribbon.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = ribbon;
      ctx.fillRect(0, 0, width, 6);
    };

    // --- Subtle horizon reflection line (polished-floor feel) ---
    const drawHorizon = (t: number) => {
      const y = height * 0.32 + Math.sin(t * 0.0003) * 4;
      const grad = ctx.createLinearGradient(0, y - 1, 0, y + 1);
      grad.addColorStop(0, "rgba(180, 220, 255, 0)");
      grad.addColorStop(0.5, "rgba(180, 220, 255, 0.12)");
      grad.addColorStop(1, "rgba(180, 220, 255, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, y - 1, width, 2);
    };

    // --- Slow light streak sweeping left-to-right across the panel ---
    // The classic "spotlight passing over lacquered metal" effect.
    const drawLightStreak = (t: number) => {
      const cycle = 11000; // 11s per full sweep
      const phase = (t % cycle) / cycle; // 0..1
      const streakX = -width * 0.2 + phase * width * 1.4;

      // Wide soft streak
      const wide = ctx.createLinearGradient(
        streakX - 140, 0,
        streakX + 140, 0
      );
      wide.addColorStop(0, "rgba(180, 220, 255, 0)");
      wide.addColorStop(0.5, "rgba(180, 220, 255, 0.07)");
      wide.addColorStop(1, "rgba(180, 220, 255, 0)");
      ctx.fillStyle = wide;
      ctx.fillRect(streakX - 140, 0, 280, height);

      // Bright thin center line of the streak
      const center = ctx.createLinearGradient(
        streakX - 24, 0,
        streakX + 24, 0
      );
      center.addColorStop(0, "rgba(255, 255, 255, 0)");
      center.addColorStop(0.5, "rgba(255, 255, 255, 0.22)");
      center.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = center;
      ctx.fillRect(streakX - 24, 0, 48, height);
    };

    // --- Mouse brightness bulge (subtle "hand near polished paint") ---
    const drawMouseGlow = () => {
      if (mouse.active < 0.02) return;
      const r = 280;
      const g = ctx.createRadialGradient(
        mouse.x, mouse.y, 0,
        mouse.x, mouse.y, r
      );
      g.addColorStop(0, `rgba(180, 220, 255, ${0.10 * mouse.active})`);
      g.addColorStop(1, "rgba(180, 220, 255, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(mouse.x - r, mouse.y - r, r * 2, r * 2);
    };

    let lastTs = performance.now();
    const step = (ts: number) => {
      const dt = Math.min(48, ts - lastTs);
      lastTs = ts;
      mouse.active *= 0.97;

      ctx.clearRect(0, 0, width, height);
      drawBackground();
      drawTopHighlight();
      drawHorizon(ts);
      drawLightStreak(ts);
      drawMouseGlow();

      rafRef.current = requestAnimationFrame(step);
    };

    const renderStatic = () => {
      ctx.clearRect(0, 0, width, height);
      drawBackground();
      drawTopHighlight();
      drawHorizon(0);
      drawLightStreak(0);
      drawMouseGlow();
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < -100 || y < -100 || x > width + 100 || y > height + 100) return;
      mouse.x = x;
      mouse.y = y;
      mouse.active = Math.min(1, mouse.active + 0.15);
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
