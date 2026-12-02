"use client";

import { useEffect, useState } from "react";

/**
 * Slow, ceremonial deceleration curve for all invitation reveals.
 * Zero bounce, graceful landing.
 */
export const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

/**
 * Viewport trigger config using amount: "some" (threshold 0) so reveals
 * reliably trigger on both tall mobile viewports and shorter preview frames.
 */
export const VIEWPORT_ONCE = {
  once: true,
  amount: "some",
} as const;

export const VIEWPORT_TIGHT = {
  once: true,
  amount: "some",
} as const;

/**
 * Detects compact (mobile) viewports without causing SSR hydration mismatches.
 * Used to dial down parallax amplitude and horizontal travel on smaller screens
 * for smooth mobile performance.
 */
export function useIsCompactViewport(): boolean {
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const update = () => setIsCompact(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return isCompact;
}

/**
 * Hydration-safe prefers-reduced-motion hook (defaults to false on SSR and
 * initial hydration pass, then syncs with the OS/browser media query).
 */
export function usePrefersReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReduced(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return prefersReduced;
}
