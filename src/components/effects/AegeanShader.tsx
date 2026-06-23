'use client';

import { useEffect, useRef } from "react";

/**
 * AegeanShader
 *
 * Animated Mediterranean-night background for the deepsea (Reservation)
 * section. Layers:
 *   1. Slowly drifting radial-gradient mesh in lemon/aegean tones
 *   2. Floating sparkle stars (twinkle + drift) like a Greek night sky
 *   3. Subtle horizontal "wave" lines that scroll sideways very slowly
 *
 * Everything is rendered on a <canvas> via requestAnimationFrame so it
 * is GPU-friendly and respects prefers-reduced-motion (auto-pauses).
 *
 * The canvas is positioned absolute inset-0 and pointer-events-none,
 * so it sits behind the section content without blocking clicks.
 */

interface Sparkle {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  driftX: number;
  driftY: number;
}

interface Wave {
  y: number;
  amp: number;
  len: number;
  speed: number;
  phase: number;
  alpha: number;
}

export default function AegeanShader() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Respect users with motion sensitivity — render a single static
    // frame instead of an animation loop.
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const sparkles: Sparkle[] = [];
    const waves: Wave[] = [];

    const seed = () => {
      // Density scales with surface area but caps out so we don't burn CPU.
      const target = Math.min(80, Math.floor((width * height) / 18000));
      sparkles.length = 0;
      for (let i = 0; i < target; i++) {
        sparkles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.4 + 0.3,
          baseAlpha: Math.random() * 0.5 + 0.2,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.6 + 0.3,
          driftX: (Math.random() - 0.5) * 0.15,
          driftY: -Math.random() * 0.12 - 0.04,
        });
      }

      waves.length = 0;
      const waveCount = 5;
      for (let i = 0; i < waveCount; i++) {
        waves.push({
          y: (height / (waveCount + 1)) * (i + 1),
          amp: 8 + Math.random() * 6,
          len: 220 + Math.random() * 180,
          speed: 0.08 + Math.random() * 0.08,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.04 + Math.random() * 0.05,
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
      seed();
    };

    let meshPhase = 0;

    const drawMesh = () => {
      // Two large radial gradients that slowly orbit — gives the deepsea
      // bg an "aegean currents" feeling without being distracting.
      const r1x = width * (0.25 + 0.1 * Math.sin(meshPhase * 0.6));
      const r1y = height * (0.35 + 0.08 * Math.cos(meshPhase * 0.5));
      const r2x = width * (0.78 + 0.08 * Math.cos(meshPhase * 0.4));
      const r2y = height * (0.72 + 0.1 * Math.sin(meshPhase * 0.55));

      const g1 = ctx.createRadialGradient(
        r1x, r1y, 0,
        r1x, r1y, Math.max(width, height) * 0.55
      );
      g1.addColorStop(0, "rgba(244, 201, 93, 0.12)"); // lemon
      g1.addColorStop(1, "rgba(244, 201, 93, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(
        r2x, r2y, 0,
        r2x, r2y, Math.max(width, height) * 0.5
      );
      g2.addColorStop(0, "rgba(20, 92, 158, 0.22)"); // aegean
      g2.addColorStop(1, "rgba(20, 92, 158, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);
    };

    const drawWaves = () => {
      ctx.lineWidth = 1;
      for (const w of waves) {
        ctx.beginPath();
        ctx.moveTo(0, w.y);
        for (let x = 0; x <= width; x += 8) {
          const y =
            w.y +
            Math.sin((x + w.phase) / w.len) * w.amp;
          ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(244, 201, 93, ${w.alpha})`;
        ctx.stroke();
      }
    };

    const drawSparkles = () => {
      for (const s of sparkles) {
        const twinkle = 0.5 + 0.5 * Math.sin(s.phase);
        const alpha = s.baseAlpha * twinkle;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 246, 220, ${alpha})`;
        ctx.fill();
        // soft halo on the brighter ones
        if (s.r > 1) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 246, 220, ${alpha * 0.08})`;
          ctx.fill();
        }
      }
    };

    const step = () => {
      ctx.clearRect(0, 0, width, height);
      meshPhase += 0.005;

      drawMesh();
      drawWaves();

      // advance + draw sparkles
      for (const s of sparkles) {
        s.phase += 0.02 * s.speed;
        s.x += s.driftX;
        s.y += s.driftY;
        // wrap around
        if (s.x < -5) s.x = width + 5;
        if (s.x > width + 5) s.x = -5;
        if (s.y < -5) s.y = height + 5;
        if (s.y > height + 5) s.y = -5;
      }
      drawSparkles();

      rafRef.current = requestAnimationFrame(step);
    };

    const renderStatic = () => {
      ctx.clearRect(0, 0, width, height);
      drawMesh();
      drawWaves();
      drawSparkles();
    };

    resize();
    window.addEventListener("resize", resize);

    if (prefersReduced) {
      renderStatic();
    } else {
      rafRef.current = requestAnimationFrame(step);
    }

    return () => {
      window.removeEventListener("resize", resize);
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
