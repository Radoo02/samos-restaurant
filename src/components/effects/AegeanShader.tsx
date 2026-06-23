'use client';

import { useEffect, useRef } from "react";

/**
 * AegeanShader — Mercedes showroom panel with cursor flashlight.
 *
 * The deepsea panel is a deep midnight-blue premium surface that
 * looks like freshly polished Mercedes G-Class car paint.
 *
 * At rest: completely static. No lines, no moving streaks, no
 * animation. Just a calm glossy dark surface.
 *
 * On mouse hover: a beautiful soft light blooms around the cursor
 * — like a flashlight illuminating polished car paint. The glow
 * follows the cursor smoothly and fades out when the cursor leaves.
 *
 * That's it. Nothing else moves.
 */

interface MouseState {
  x: number;
  y: number;
  active: number; // 0..1 — how strongly the glow is showing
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

    // --- Background: deep almost-black navy (Mercedes showroom) ---
    // Completely static. No animation, no lines.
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
      const cy = 0;
      const r = Math.max(width, height) * 0.55;
      const g2 = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g2.addColorStop(0, "rgba(80, 140, 220, 0.16)");
      g2.addColorStop(1, "rgba(80, 140, 220, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // Subtle specular highlight along the TOP edge of the panel
      // (showroom light catching the top of a polished car)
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

    // --- Cursor glow: flashlight illuminating polished paint ---
    // Only drawn when mouse.active > threshold. Soft, layered radial
    // gradients create a beautiful bloom around the cursor.
    const drawCursorGlow = () => {
      if (mouse.active < 0.02) return;
      const a = mouse.active;

      // Outer wide soft glow (cool blue tint — the surface brightens)
      const rOuter = 360;
      const outer = ctx.createRadialGradient(
        mouse.x, mouse.y, 0,
        mouse.x, mouse.y, rOuter
      );
      outer.addColorStop(0, `rgba(150, 200, 255, ${0.22 * a})`);
      outer.addColorStop(0.5, `rgba(120, 180, 240, ${0.08 * a})`);
      outer.addColorStop(1, "rgba(120, 180, 240, 0)");
      ctx.fillStyle = outer;
      ctx.fillRect(
        mouse.x - rOuter, mouse.y - rOuter,
        rOuter * 2, rOuter * 2
      );

      // Middle bright glow (warmer white — the flashlight core)
      const rMid = 180;
      const mid = ctx.createRadialGradient(
        mouse.x, mouse.y, 0,
        mouse.x, mouse.y, rMid
      );
      mid.addColorStop(0, `rgba(255, 255, 255, ${0.35 * a})`);
      mid.addColorStop(0.4, `rgba(220, 240, 255, ${0.18 * a})`);
      mid.addColorStop(1, "rgba(220, 240, 255, 0)");
      ctx.fillStyle = mid;
      ctx.fillRect(
        mouse.x - rMid, mouse.y - rMid,
        rMid * 2, rMid * 2
      );

      // Inner hot spot — brightest at the very center
      const rInner = 70;
      const inner = ctx.createRadialGradient(
        mouse.x, mouse.y, 0,
        mouse.x, mouse.y, rInner
      );
      inner.addColorStop(0, `rgba(255, 255, 255, ${0.55 * a})`);
      inner.addColorStop(0.6, `rgba(255, 255, 255, ${0.15 * a})`);
      inner.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = inner;
      ctx.fillRect(
        mouse.x - rInner, mouse.y - rInner,
        rInner * 2, rInner * 2
      );

      // Specular streak — a thin bright horizontal line through the
      // cursor position, like a flashlight reflecting off glossy paint.
      // This is the magic detail that makes it feel "premium glossy"
      // rather than just a glow.
      const streakW = 240;
      const streakH = 8;
      const streak = ctx.createLinearGradient(
        mouse.x - streakW, 0,
        mouse.x + streakW, 0
      );
      streak.addColorStop(0, "rgba(255, 255, 255, 0)");
      streak.addColorStop(0.5, `rgba(255, 255, 255, ${0.55 * a})`);
      streak.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = streak;
      ctx.fillRect(mouse.x - streakW, mouse.y - streakH / 2, streakW * 2, streakH);

      // Even thinner brighter core line on top of the streak
      const core = ctx.createLinearGradient(
        mouse.x - 100, 0,
        mouse.x + 100, 0
      );
      core.addColorStop(0, "rgba(255, 255, 255, 0)");
      core.addColorStop(0.5, `rgba(255, 255, 255, ${0.85 * a})`);
      core.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = core;
      ctx.fillRect(mouse.x - 100, mouse.y - 1, 200, 2);
    };

    // Animation loop — but the only thing that changes per frame is
    // the cursor glow (when active > threshold). The background is
    // completely static.
    let lastTs = performance.now();
    const step = (ts: number) => {
      const dt = Math.min(48, ts - lastTs);
      lastTs = ts;
      // Decay mouse influence smoothly when the cursor stops or leaves
      mouse.active *= 0.94;

      ctx.clearRect(0, 0, width, height);
      drawBackground();
      drawCursorGlow();

      rafRef.current = requestAnimationFrame(step);
    };

    const renderStatic = () => {
      ctx.clearRect(0, 0, width, height);
      drawBackground();
      drawCursorGlow();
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
