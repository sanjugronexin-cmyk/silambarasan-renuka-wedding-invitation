"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { EASE_LUXURY, VIEWPORT_ONCE, VIEWPORT_TIGHT } from "@/lib/motion";
import type { WeddingConfig } from "@/lib/wedding-config";

export interface GallerySectionProps {
  readonly config: Pick<WeddingConfig, "galleryIntro">;
}

const artwork = { width: 941, height: 1672 };
const artworkPath = "/assets/gallery/invitation";

const layers = [
  { id: "heading", left: 208, top: 93, width: 530, height: 460, delay: 0, alt: "" },
  { id: "central-portrait", left: 294, top: 560, width: 355, height: 460, delay: 0.06, alt: "Silambarasan and Renuka in the central gold portrait frame" },
  { id: "upper-left-photo", left: 43, top: 625, width: 251, height: 362, delay: 0.2, alt: "Silambarasan and Renuka in the left gold portrait frame" },
  { id: "upper-right-photo", left: 649, top: 625, width: 247, height: 362, delay: 0.34, alt: "Renuka holding a bouquet beside Silambarasan" },
  { id: "lower-left-photo", left: 43, top: 990, width: 266, height: 309, delay: 0.48, alt: "Lit brass oil lamp" },
  { id: "lower-right-photo", left: 626, top: 990, width: 280, height: 309, delay: 0.62, alt: "Flower-draped wedding hall" },
  { id: "lower-center-photo", left: 309, top: 1020, width: 317, height: 265, delay: 0.74, alt: "Brass bowl with floating lotus flowers" },
  { id: "bottom-divider", left: 282, top: 1304, width: 380, height: 53, delay: 0.25, alt: "" },
] as const;

export function Gallery({ config }: GallerySectionProps) {
  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="invitation-scene w-full overflow-hidden bg-[#fbe5ca]">
      <div className="relative mx-auto w-full max-w-[680px]">
        <div className="sr-only">
          <p>The Memories</p>
          <h2 id="gallery-heading">Gallery</h2>
          <p>{config.galleryIntro}</p>
        </div>
        <Image
          src={`${artworkPath}-background.webp`}
          alt=""
          width={artwork.width}
          height={artwork.height}
          unoptimized
          className="block h-auto w-full"
        />
        {layers.map(({ id, left, top, width, height, delay, alt }) => {
          const isHeading = id === "heading";
          const isDivider = id === "bottom-divider";
          const isPhoto = !isHeading && !isDivider;
          const reveal = isHeading
            ? { hidden: { y: 20 }, visible: { y: 0 }, duration: 1.05 }
            : isDivider
              ? { hidden: { scaleX: 0.86 }, visible: { scaleX: 1 }, duration: 0.95 }
              : { hidden: { scale: 0.9 }, visible: { scale: 1 }, duration: 1.1 };

          return (
            <motion.div
              key={id}
              data-gallery-layer={id}
              initial="hidden"
              whileInView="visible"
              viewport={isPhoto ? VIEWPORT_TIGHT : VIEWPORT_ONCE}
              className="absolute"
              style={{
                left: `${(left / artwork.width) * 100}%`,
                top: `${(top / artwork.height) * 100}%`,
                width: `${(width / artwork.width) * 100}%`,
              }}
            >
              <motion.div
                variants={{
                  hidden: { opacity: 0, ...reveal.hidden },
                  visible: { opacity: 1, ...reveal.visible },
                }}
                transition={{ duration: reveal.duration, delay, ease: EASE_LUXURY }}
              >
                <Image
                  src={`${artworkPath}-${id}.webp`}
                  alt={alt}
                  width={width}
                  height={height}
                  unoptimized
                  className="block h-auto w-full"
                />
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
