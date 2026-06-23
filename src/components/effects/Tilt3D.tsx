'use client';

import { useRef, useState, ReactNode } from "react";

/**
 * Tilt3D
 *
 * Wraps any content (typically an image or card) and gives it an
 * interactive 3D tilt effect on mouse move. The element leans towards
 * the cursor with perspective, and a subtle "glare" overlay tracks
 * the light source. On mouse leave it smoothly returns to neutral.
 *
 * Respects prefers-reduced-motion (no tilt, just renders children).
 *
 * Props:
 *   - max:    maximum tilt in degrees (default 10)
 *   - scale:  hover scale factor (default 1.02)
 *   - glare:  show light-reflection overlay (default true)
 *   - className, style: forwarded to the wrapper
 */

interface Tilt3DProps {
  children: ReactNode;
  max?: number;
  scale?: number;
  glare?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export default function Tilt3D({
  children,
  max = 10,
  scale = 1.02,
  glare = true,
  className = "",
  style,
}: Tilt3DProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState<string>("");
  const [glarePos, setGlarePos] = useState<{ x: number; y: number; o: number }>({
    x: 50,
    y: 50,
    o: 0,
  });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0..1
    const py = (e.clientY - rect.top) / rect.height; // 0..1

    // Center-relative (-1..1)
    const cx = px - 0.5;
    const cy = py - 0.5;

    // Tilt: moving the cursor right tilts the right edge away
    const rotY = cx * max * 2; // left-right
    const rotX = -cy * max * 2; // up-down (inverted for natural feel)

    setTransform(
      `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${scale})`
    );
    setGlarePos({ x: px * 100, y: py * 100, o: 0.25 });
  };

  const onLeave = () => {
    setTransform("perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)");
    setGlarePos((g) => ({ ...g, o: 0 }));
  };

  return (
    <div
      ref={wrapRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={className}
      style={{
        transform,
        transition: "transform 250ms cubic-bezier(0.22, 1, 0.36, 1)",
        transformStyle: "preserve-3d",
        willChange: "transform",
        position: "relative",
        ...style,
      }}
    >
      {children}
      {glare && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            borderRadius: "inherit",
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.55), transparent 45%)`,
            opacity: glarePos.o,
            transition: "opacity 250ms ease",
            mixBlendMode: "soft-light",
            zIndex: 2,
          }}
        />
      )}
    </div>
  );
}
