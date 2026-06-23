'use client';

import { useEffect, useRef } from "react";

/**
 * AegeanShader — Mercedes G-Class inspired premium glossy shape.
 *
 * The deepsea panel now features a single large organic shape with
 * the look of fresh Mercedes "China Blue" / midnight-blue car paint:
 *   - Deep almost-black base transitioning to a faint blue tint at top
 *   - Strong bright white specular highlight along the top edge (like
 *     showroom lighting on a freshly polished car)
 *   - A slow-moving light streak sweeping across the surface — the
 *     classic "spotlight passing over lacquered metal" effect
 *   - Soft reflection beneath the shape for added depth
 *
 * The shape is static at rest; the only motion is the slow light
 * streak sweeping across. The mouse adds a subtle magnetic lift
 * (preserves the previous interaction behaviour).
 */

interface MouseState {
  x: number;
  y: number;
  inside: boolean;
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

    const mouse: MouseState = { x: 0, y: 0, inside: false };

    let currentY = 0;
    let targetY = 0;
    const MAX_LIFT_RATIO = 0.22;

    let currentTilt = 0;
    let targetTilt = 0;

    let shapeRadius = 0;
    let shapeCenterX = 0;
    let shapeRestY = 0;

    // Offscreen pre-rendered shape (rebuilt on resize only)
    const off = document.createElement("canvas");
    const offCtx = off.getContext("2d");
    if (!offCtx) return;

    // Perturbations used to build the organic outline — kept constant
    // so the shape itself never morphs, only translates.
    const perturbations = [
      { freq: 2, amp: 0.07, phase: 0 },
      { freq: 3, amp: 0.045, phase: 1.1 },
      { freq: 5, amp: 0.025, phase: 2.3 },
    ];

    const buildPath = (cx: number, cy: number, baseR: number) => {
      const points = 80;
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
    };

    const renderShapeToOffscreen = () => {
      const margin = Math.max(80, height * MAX_LIFT_RATIO + 60);
      off.width = Math.floor(width * dpr);
      off.height = Math.floor((height + margin * 2) * dpr);
      offCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      offCtx.clearRect(0, 0, width, height + margin * 2);

      const cx = width / 2;
      const cy = margin + shapeRestY;
      const baseR = shapeRadius;

      // 1. Main fill — Mercedes midnight blue vertical gradient
      buildPath(cx, cy, baseR);
      const grad = offCtx.createLinearGradient(0, cy - baseR, 0, cy + baseR);
      grad.addColorStop(0, "#1a3a5c");   // faint blue tint at top
      grad.addColorStop(0.25, "#0f2742"); // midnight blue
      grad.addColorStop(0.6, "#071728");  // very deep navy
      grad.addColorStop(1, "#020910");    // almost black at bottom
      offCtx.fillStyle = grad;
      offCtx.fill();

      // 2. Strong white specular highlight along the top edge
      offCtx.save();
      buildPath(cx, cy, baseR);
      offCtx.clip();

      // Wide soft top highlight
      const hl1 = offCtx.createLinearGradient(0, cy - baseR, 0, cy - baseR * 0.1);
      hl1.addColorStop(0, "rgba(255, 255, 255, 0.85)");
      hl1.addColorStop(0.3, "rgba(255, 255, 255, 0.35)");
      hl1.addColorStop(0.7, "rgba(180, 220, 255, 0.12)");
      hl1.addColorStop(1, "rgba(255, 255, 255, 0)");
      offCtx.fillStyle = hl1;
      offCtx.fillRect(cx - baseR * 1.2, cy - baseR, baseR * 2.4, baseR * 1.0);

      // Bright thin "ribbon" of light at the very top edge
      const hl2 = offCtx.createLinearGradient(0, cy - baseR, 0, cy - baseR * 0.7);
      hl2.addColorStop(0, "rgba(255, 255, 255, 1)");
      hl2.addColorStop(0.5, "rgba(220, 240, 255, 0.6)");
      hl2.addColorStop(1, "rgba(255, 255, 255, 0)");
      offCtx.fillStyle = hl2;
      offCtx.fillRect(cx - baseR * 1.1, cy - baseR, baseR * 2.2, baseR * 0.3);

      // Inner blue glow near top — gives the paint "depth"
      const glow = offCtx.createRadialGradient(
        cx, cy - baseR * 0.4, 0,
        cx, cy - baseR * 0.4, baseR * 0.7
      );
      glow.addColorStop(0, "rgba(80, 150, 220, 0.25)");
      glow.addColorStop(1, "rgba(80, 150, 220, 0)");
      offCtx.fillStyle = glow;
      offCtx.fillRect(cx - baseR, cy - baseR, baseR * 2, baseR * 1.2);

      // Subtle bottom reflection — like the shape is sitting on glass
      const refl = offCtx.createLinearGradient(0, cy + baseR * 0.5, 0, cy + baseR);
      refl.addColorStop(0, "rgba(60, 110, 180, 0)");
      refl.addColorStop(1, "rgba(60, 110, 180, 0.18)");
      offCtx.fillStyle = refl;
      offCtx.fillRect(cx - baseR, cy + baseR * 0.5, baseR * 2, baseR * 0.5);

      offCtx.restore();

      // 3. Crisp edge highlight along the top arc — polished metal edge
      offCtx.save();
      offCtx.beginPath();
      const arcStart = Math.PI * 1.1;
      const arcEnd = Math.PI * 1.9;
      for (let i = 0; i <= 50; i++) {
        const t = i / 50;
        const angle = arcStart + (arcEnd - arcStart) * t;
        let r = baseR + 0.5;
        for (const p of perturbations) {
          r += baseR * p.amp * Math.sin(angle * p.freq + p.phase);
        }
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        if (i === 0) offCtx.moveTo(x, y);
        else offCtx.lineTo(x, y);
      }
      offCtx.strokeStyle = "rgba(255, 255, 255, 0.65)";
      offCtx.lineWidth = 1.5;
      offCtx.lineCap = "round";
      offCtx.stroke();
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

      shapeRadius = Math.min(width * 0.34, height * 0.44);
      shapeCenterX = width / 2;
      shapeRestY = height * 0.55;

      renderShapeToOffscreen();
    };

    // Background — very deep almost-black navy (Mercedes showroom shadow)
    const drawBackground = () => {
      const g = ctx.createLinearGradient(0, 0, 0, height);
      g.addColorStop(0, "#040a14");
      g.addColorStop(0.5, "#02060d");
      g.addColorStop(1, "#010305");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);

      // Faint cool glow from the top — ceiling light in a showroom
      const cx = width * 0.5;
      const cy = height * 0.15;
      const r = Math.max(width, height) * 0.5;
      const g2 = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g2.addColorStop(0, "rgba(60, 120, 200, 0.10)");
      g2.addColorStop(1, "rgba(60, 120, 200, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);
    };

    // Moving light streak — sweeps slowly left-to-right across the
    // surface of the shape (spotlight passing over car paint).
    const drawLightStreak = (t: number, shapeOffsetY: number, tilt: number) => {
      const margin = Math.max(80, height * MAX_LIFT_RATIO + 60);
      const cx = shapeCenterX;
      const cy = shapeRestY - shapeOffsetY + margin;
      const baseR = shapeRadius;

      const cycle = 9000; // 9 seconds per sweep
      const phase = (t % cycle) / cycle;
      const streakX = cx - baseR * 1.5 + phase * baseR * 3;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((tilt * 6 * Math.PI) / 180);
      ctx.translate(-cx, -cy);

      // Re-build the shape path on the main canvas to clip
      const points = 80;
      ctx.beginPath();
      for (let i = 0; i <= points; i++) {
        const angle = (i / points) * Math.PI * 2;
        let r = baseR;
        for (const p of perturbations) {
          r += baseR * p.amp * Math.sin(angle * p.freq + p.phase);
        }
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.clip();

      // Vertical streak with strong white core
      const streakGrad = ctx.createLinearGradient(
        streakX - 60, 0,
        streakX + 60, 0
      );
      streakGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
      streakGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.35)");
      streakGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = streakGrad;
      ctx.fillRect(streakX - 60, cy - baseR, 120, baseR * 2);

      // Bright thin center line of the streak
      const centerGrad = ctx.createLinearGradient(
        streakX - 12, 0,
        streakX + 12, 0
      );
      centerGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
      centerGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.75)");
      centerGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = centerGrad;
      ctx.fillRect(streakX - 12, cy - baseR, 24, baseR * 2);

      ctx.restore();
    };

    let lastTs = performance.now();
    const step = (ts: number) => {
      const dt = Math.min(48, ts - lastTs);
      lastTs = ts;

      const lerpFactor = 1 - Math.pow(0.001, dt / 1000);
      currentY += (targetY - currentY) * lerpFactor;
      currentTilt += (targetTilt - currentTilt) * lerpFactor;

      ctx.clearRect(0, 0, width, height);
      drawBackground();

      // Draw the pre-rendered glossy shape
      const margin = Math.max(80, height * MAX_LIFT_RATIO + 60);
      ctx.save();
      ctx.translate(shapeCenterX, shapeRestY - currentY + margin);
      ctx.rotate((currentTilt * 6 * Math.PI) / 180);
      ctx.translate(-shapeCenterX, -(shapeRestY + margin));
      ctx.globalAlpha = 1;
      ctx.drawImage(off, 0, 0, width, height + margin * 2);
      ctx.restore();

      // Draw the moving light streak on top, clipped to the shape
      drawLightStreak(ts, currentY, currentTilt);

      rafRef.current = requestAnimationFrame(step);
    };

    const renderStatic = () => {
      ctx.clearRect(0, 0, width, height);
      drawBackground();
      const margin = Math.max(80, height * MAX_LIFT_RATIO + 60);
      ctx.drawImage(off, 0, 0, width, height + margin * 2);
      drawLightStreak(0, 0, 0);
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

      const normY = 1 - (y / height);
      targetY = normY * height * MAX_LIFT_RATIO;
      const normX = (x / width) * 2 - 1;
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
