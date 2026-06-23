'use client';

import { useEffect, useRef, ReactNode } from "react";

/**
 * ParallaxHero
 *
 * Wraps the hero background image and gives it a subtle 3D parallax:
 * the image translates a few pixels opposite to the cursor, creating
 * a sense of depth without being distracting. Uses requestAnimationFrame
 * + spring-style lerp so the motion feels smooth and never janky.
 *
 * The wrapped <img> is scaled to 115% so the parallax shift never
 * reveals empty edges.
 *
 * Respects prefers-reduced-motion (no parallax, image stays static).
 */

interface ParallaxHeroProps {
  children: ReactNode;
  /** Maximum offset in px that the image will shift (default 14). */
  max?: number;
  className?: string;
}

export default function ParallaxHero({
  children,
  max = 14,
  className = "",
}: ParallaxHeroProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const onMove = (e: MouseEvent) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      // -1..1 across the viewport
      const nx = (e.clientX / w) * 2 - 1;
      const ny = (e.clientY / h) * 2 - 1;
      target.current.x = -nx * max;
      target.current.y = -ny * max;
    };

    const loop = () => {
      // Lerp towards target for smooth, laggy motion
      current.current.x += (target.current.x - current.current.x) * 0.06;
      current.current.y += (target.current.y - current.current.y) * 0.06;
      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${current.current.x.toFixed(2)}px, ${current.current.y.toFixed(2)}px, 0)`;
      }
      rafRef.current = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [max]);

  return (
    <div ref={wrapRef} className={className} style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <div
        ref={innerRef}
        style={{
          position: "absolute",
          inset: "-7%", // 115% scale so 14px parallax never reveals edges
          willChange: "transform",
        }}
      >
        {children}
      </div>
    </div>
  );
}
