"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { EASE_LUXURY, VIEWPORT_ONCE, useIsCompactViewport } from "@/lib/motion";

const artwork = { width: 920, height: 1710 };
const frame = { top: 603, width: 346, height: 572 };
const artworkPath = "/assets/wedding-schedule/invitation";

const events = [
  { id: "reception", left: 91, label: "Reception, Wednesday 27 January 2027", time: "7:00–10:00 PM" },
  { id: "wedding", left: 481, label: "Wedding, Thursday 28 January 2027", time: "9:00–10:30 AM" },
] as const;

export function WeddingSchedule() {
  const isCompact = useIsCompactViewport();
  const cardRiseDistance = isCompact ? 28 : 40;

  return (
    <section
      id="wedding-schedule"
      aria-labelledby="wedding-schedule-heading"
      className="invitation-scene w-full overflow-hidden bg-[#fbe5ca]"
    >
      <div className="relative mx-auto w-full max-w-[680px] [container-type:inline-size]">
        <div className="sr-only">
          <p>The Big Day</p>
          <h2 id="wedding-schedule-heading">Wedding Schedule</h2>
          <p>
            Join us as we celebrate this special journey with traditional rituals,
            cherished customs, and joyful moments.
          </p>
        </div>
        <Image
          src={`${artworkPath}-background.webp`}
          alt=""
          width={artwork.width}
          height={artwork.height}
          unoptimized
          className="block h-auto w-full"
        />
        <ol className="absolute inset-0">
          {events.map(({ id, left, label, time }, index) => (
            <motion.li
              key={id}
              data-schedule-layer={`${id}-card`}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="absolute"
              style={{
                left: `${(left / artwork.width) * 100}%`,
                top: `${(frame.top / artwork.height) * 100}%`,
                width: `${(frame.width / artwork.width) * 100}%`,
              }}
            >
              <motion.div
                className="relative"
                variants={{
                  hidden: { opacity: 0, y: cardRiseDistance },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 1.05, delay: index * 0.22, ease: EASE_LUXURY }}
              >
                <Image
                  src={`${artworkPath}-${id}-timed.webp`}
                  alt={label}
                  width={frame.width}
                  height={frame.height}
                  unoptimized
                  className="block h-auto w-full"
                />
                <p className="absolute inset-x-0 top-[76%] -translate-y-1/2 whitespace-nowrap text-center font-invitation-heading text-[clamp(10px,2.8cqw,19px)] leading-none tracking-[0.03em] text-[#741e16]">
                  {time}
                </p>
              </motion.div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
