"use client";

import Image from "next/image";
import { motion } from "motion/react";
import {
  EASE_LUXURY,
  VIEWPORT_ONCE,
  useIsCompactViewport,
} from "@/lib/motion";

const parts = [
  { name: "heading", height: 450, alt: "The Bride & Groom — Meet Our Couple", duration: 1.05, delay: 0 },
  { name: "portrait", height: 605, alt: "Silambarasan and Renuka together in a gold frame", duration: 1.15, delay: 0.14 },
  { name: "groom", height: 184, alt: "Groom — Silambarasan", duration: 1.1, delay: 0.22 },
  { name: "bride", height: 191, alt: "Bride — Renuka (Manju)", duration: 1.1, delay: 0.32 },
] as const;

const artworkWidth = 941;
const artworkSizes = "(max-width: 680px) 100vw, 680px";

export function Couple() {
  const isCompact = useIsCompactViewport();

  return (
    <section
      id="couple"
      aria-label="Meet Our Couple"
      className="invitation-scene w-full overflow-hidden bg-[#fbe5ca]"
    >
      <div className="mx-auto w-full max-w-[680px]">
        {parts.map(({ name, height, alt, duration, delay }) => (
          <div key={name} className="overflow-hidden">
            <motion.div
              initial={{
                opacity: 0,
                x: name === "groom" ? (isCompact ? 18 : 30) : name === "bride" ? (isCompact ? -18 : -30) : 0,
                y: name === "portrait" ? (isCompact ? 24 : 42) : name === "heading" ? 22 : 0,
              }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration, delay, ease: EASE_LUXURY }}
            >
              <Image
                src={`/assets/couple/invitation-${name}.png`}
                alt={alt}
                width={artworkWidth}
                height={height}
                sizes={artworkSizes}
                className="block h-auto w-full"
              />
            </motion.div>
          </div>
        ))}
        <Image
          src="/assets/couple/invitation-foreground.png"
          alt=""
          width={artworkWidth}
          height={242}
          sizes={artworkSizes}
          className="block h-auto w-full"
        />
      </div>
    </section>
  );
}
