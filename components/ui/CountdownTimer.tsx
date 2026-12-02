"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { DecorativeImage } from "@/components/ui/DecorativeImage";
import { EASE_LUXURY, VIEWPORT_ONCE } from "@/lib/motion";
import {
  computeCountdownSnapshot,
  getInitialCountdownSnapshot,
  parseWeddingTimestamp,
  type CountdownSnapshot,
  type CountdownValues,
} from "@/lib/countdown";

export interface CountdownTimerProps {
  readonly weddingDateTime: string | null;
  readonly timeZone: "Asia/Kolkata";
}

interface CountdownUnitMeta {
  readonly key: keyof CountdownValues;
  readonly label: string;
  readonly layerName: "days" | "hours" | "minutes" | "seconds";
}

const COUNTDOWN_UNITS: readonly CountdownUnitMeta[] = [
  { key: "days", label: "Days", layerName: "days" },
  { key: "hours", label: "Hours", layerName: "hours" },
  { key: "minutes", label: "Minutes", layerName: "minutes" },
  { key: "seconds", label: "Seconds", layerName: "seconds" },
] as const;

const IS_DEVELOPMENT = process.env.NODE_ENV === "development";

export function CountdownTimer({
  weddingDateTime,
  timeZone,
}: CountdownTimerProps) {
  const parsed = parseWeddingTimestamp(weddingDateTime);
  const [clientNowMs, setClientNowMs] = useState<number | null>(null);

  useEffect(() => {
    if (parsed.kind === "unconfigured") {
      return;
    }

    if (parsed.kind === "invalid" || parsed.timestampMs === null) {
      if (IS_DEVELOPMENT) {
        console.error(
          `[CountdownTimer] Invalid weddingDateTime "${weddingDateTime}" (${timeZone}). Expected ISO 8601 format with explicit offset, e.g. "2026-02-26T08:00:00+05:30".`
        );
      }
      return;
    }

    const targetMs = parsed.timestampMs;
    let intervalId: number | null = null;
    let rafId: number | null = null;

    const syncFromClock = () => {
      const currentMs = Date.now();
      setClientNowMs(currentMs);
      if (currentMs >= targetMs && intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
    };

    rafId = window.requestAnimationFrame(syncFromClock);

    if (targetMs > Date.now()) {
      intervalId = window.setInterval(syncFromClock, 1000);
    }

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        syncFromClock();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [parsed.kind, parsed.timestampMs, weddingDateTime, timeZone]);

  let snapshot: CountdownSnapshot;
  if (parsed.kind !== "valid" || parsed.timestampMs === null || clientNowMs === null) {
    snapshot = getInitialCountdownSnapshot(weddingDateTime);
  } else {
    snapshot = computeCountdownSnapshot(parsed.timestampMs, clientNowMs);
  }

  return (
    <div className="w-full flex flex-col items-center">
      {/* Four-Column Ornamental Countdown Frames (Preserved Across All Viewports) */}
      <ol
        aria-label="Wedding countdown"
        className="grid w-full max-w-[760px] grid-cols-4 items-center gap-x-[2.6%] min-[360px]:gap-x-[3.2%] md:gap-x-7 lg:gap-x-9 px-[4.5%] min-[360px]:px-[6%] md:px-10"
      >
        {COUNTDOWN_UNITS.map((unit, index) => {
          const displayValue = snapshot.values[unit.key];
          const isLongDays = unit.key === "days" && displayValue.length >= 3;

          return (
            <motion.li
              key={unit.key}
              data-countdown-layer={unit.layerName}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: 0.95,
                delay: 0.1 + index * 0.12,
                ease: EASE_LUXURY,
              }}
              className="w-full"
            >
              <div className="relative w-full aspect-[842/1314] flex flex-col items-center justify-center text-center">
                {/* Original Ornamental Gold Frame */}
                <div
                  aria-hidden="true"
                  className="decorative-layer pointer-events-none absolute inset-0"
                >
                  <DecorativeImage
                    assetId="countdown-frame"
                    decorative
                    sizes="(max-width: 768px) 22vw, 175px"
                    className="h-full w-full object-contain"
                  />
                </div>

                {/* Interior Number & Unit Label */}
                <div className="relative z-1 flex h-full w-full flex-col items-center justify-between px-[8%] pt-[22%] pb-[10.5%]">
                  <div className="flex flex-1 flex-col items-center justify-center">
                    <span
                      className={`font-invitation-heading italic font-medium text-maroon tabular-nums leading-none tracking-tight ${
                        isLongDays
                          ? "text-[clamp(1.02rem,5.1vw,2.25rem)]"
                          : "text-[clamp(1.2rem,6.3vw,2.65rem)]"
                      }`}
                    >
                      {displayValue}
                    </span>
                    <span className="mt-[10%] font-invitation-heading italic text-maroon/95 text-[clamp(0.56rem,2.6vw,1.02rem)] leading-none">
                      {unit.label}
                    </span>
                  </div>

                  {/* Subtle Interior Gold Lotus at Bottom Tip */}
                  <div
                    aria-hidden="true"
                    className="decorative-layer w-[23%] max-w-[28px]"
                  >
                    <DecorativeImage
                      assetId="countdown-top-flower"
                      decorative
                      sizes="30px"
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
            </motion.li>
          );
        })}
      </ol>

      {/* Non-intrusive Status Note When Date Is Unconfigured or Invalid */}
      {snapshot.status === "unconfigured" ? (
        <p className="mt-[2.2vw] md:mt-4 px-4 font-invitation-body italic text-maroon/75 text-[clamp(0.66rem,2.5vw,0.88rem)]">
          Wedding date will be announced soon.
        </p>
      ) : null}

      {snapshot.status === "invalid" && IS_DEVELOPMENT ? (
        <p className="mt-[2.2vw] md:mt-4 px-4 font-invitation-body italic text-maroon/80 text-[clamp(0.66rem,2.5vw,0.88rem)]">
          Invalid wedding date configuration (expected ISO 8601 IST timestamp).
        </p>
      ) : null}
    </div>
  );
}
