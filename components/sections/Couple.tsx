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
  { name: "groom", height: 216, alt: "Groom - M. Silambarasan", duration: 1.1, delay: 0.22 },
  { name: "bride", height: 191, alt: "Bride - E. Renuka (Manju)", duration: 1.1, delay: 0.32 },
] as const;

const nameInitials = {
  groom: { text: "M.", position: "right-[73%] top-[48%]" },
  bride: { text: "E.", position: "right-[78%] top-[58%]" },
} as const;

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
      <div className="mx-auto w-full max-w-[680px] [container-type:inline-size]">
        {parts.map(({ name, height, alt, duration, delay }) => (
          <div key={name} className="overflow-hidden">
            <motion.div
              className="relative"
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
              {(name === "groom" || name === "bride") && (
                <span
                  aria-hidden="true"
                  className={`absolute -translate-y-1/2 text-[7cqw] leading-none text-[#741e16] [font-family:var(--font-script)] ${nameInitials[name].position}`}
                >
                  {nameInitials[name].text}
                </span>
              )}
              {name === "groom" && (
                <p className="absolute inset-x-0 top-[77%] -translate-y-1/2 text-center font-invitation-heading text-[clamp(10px,3.1cqw,21px)] leading-none text-[#741e16]">
                  (B.com., MBA)
                </p>
              )}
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
