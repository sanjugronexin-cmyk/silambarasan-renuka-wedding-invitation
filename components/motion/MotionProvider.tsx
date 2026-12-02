"use client";

import { useEffect, type ReactNode } from "react";
import { MotionConfig, cancelFrame, frame } from "motion/react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export interface MotionProviderProps {
  readonly children: ReactNode;
}

/**
 * Provides global reduced-motion accessibility via MotionConfig and
 * frame-synced, exponentially damped Lenis smooth scrolling so both gentle
 * and fast wheel/trackpad/touch scrolls glide smoothly like butter.
 */
export function MotionProvider({ children }: MotionProviderProps) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.065,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      syncTouch: true,
      syncTouchLerp: 0.075,
      touchInertiaExponent: 1.55,
      touchMultiplier: 1.0,
      overscroll: true,
      autoResize: true,
      respectReducedMotion: true,
      virtualScroll: (data) => {
        // Soft-compress extreme single-tick wheel/swipe spikes so fast
        // scrolling builds silky momentum instead of jumping abruptly.
        if (Math.abs(data.deltaY) > 1) {
          const maxImpulse = data.event.type.includes("touch") ? 220 : 260;
          data.deltaY =
            Math.sign(data.deltaY) *
            maxImpulse *
            Math.tanh(Math.abs(data.deltaY) / maxImpulse);
        }
        return true;
      },
    });

    // Lock Lenis to Motion's frame scheduler so scroll updates and parallax
    // transforms execute in the exact same animation frame with zero jitter.
    const update = (data: { timestamp: number }) => {
      lenis.raf(data.timestamp);
    };

    frame.update(update, true);

    return () => {
      cancelFrame(update);
      lenis.destroy();
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
