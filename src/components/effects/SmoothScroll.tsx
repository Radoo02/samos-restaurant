'use client';

import { useEffect, ReactNode } from "react";

/**
 * SmoothScroll
 *
 * Intercepts ALL clicks on internal hash links (`<a href="#...">`)
 * across the whole page and:
 *   1. Prevents the browser default (which would append `#hash` to the URL)
 *   2. Smoothly scrolls to the target element via `scrollIntoView`
 *
 * Result: the browser address bar stays clean — visitors never see
 * `#meniu`, `#rezervari`, `#poveste` etc. no matter what they click.
 *
 * External links (`http://`, `https://`, `mailto:`, `tel:`) are NOT
 * affected — they keep their default behavior.
 *
 * Accessibility:
 *   - Modifier-key clicks (Cmd/Ctrl/Shift/Alt) are ignored so users can
 *     still "open in new tab" if they really want to (even though hash
 *     links wouldn't open in a new tab anyway).
 *   - Middle-clicks are ignored.
 *   - If the target element doesn't exist, we let the browser fall back
 *     to its default behavior (so broken links are still visible).
 */

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      // Only intercept plain left-clicks
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      // Walk up from the click target to find an anchor (in case the click
      // landed on a child element inside the <a>).
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || !href.startsWith("#")) return;

      // Plain "#" with no id — just prevent the jump to top
      if (href === "#") {
        e.preventDefault();
        return;
      }

      const id = href.slice(1);
      const el = document.getElementById(id);
      if (!el) {
        // Target doesn't exist — let the browser do its thing (or nothing)
        return;
      }

      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });

      // Also update focus for accessibility (without changing the URL)
      // setTimeout lets the scroll start first, then we move focus.
      window.setTimeout(() => {
        el.setAttribute("tabindex", "-1");
        el.focus({ preventScroll: true });
      }, 300);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return <>{children}</>;
}
