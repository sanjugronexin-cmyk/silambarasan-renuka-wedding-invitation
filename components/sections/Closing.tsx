"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { DecorativeImage } from "@/components/ui/DecorativeImage";
import {
  EASE_LUXURY,
  VIEWPORT_ONCE,
  useIsCompactViewport,
  usePrefersReducedMotion,
} from "@/lib/motion";
import type { WeddingConfig } from "@/lib/wedding-config";

export interface ClosingSectionProps {
  readonly config: Pick<
    WeddingConfig,
    "closingMessage" | "closingSignature"
  >;
}

export function Closing({ config }: ClosingSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const isCompact = useIsCompactViewport();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    mass: 0.4,
    restDelta: 0.0005,
  });

  const parallaxScale = prefersReducedMotion ? 0 : isCompact ? 0.48 : 1;

  // Far horizon trees lag gently downward as the viewer approaches the finale
  const treesY = useTransform(
    smoothProgress,
    (p) => (1 - p) * -58 * parallaxScale
  );
  const treeLeftX = useTransform(
    smoothProgress,
    (p) => (1 - p) * -12 * parallaxScale
  );
  const treeRightX = useTransform(
    smoothProgress,
    (p) => (1 - p) * 12 * parallaxScale
  );

  // Upper silk & flowering canopy glide softly into place from above (never exposing a top gap)
  const canopyY = useTransform(
    smoothProgress,
    (p) => (1 - p) * -24 * parallaxScale
  );

  // Editorial tribute floats gently on a mid-depth plane
  const contentY = useTransform(
    smoothProgress,
    (p) => (1 - p) * -28 * parallaxScale
  );

  // Temple, ceremonial elephants & reflective lotus pond rise grandly into frame
  const sceneY = useTransform(
    smoothProgress,
    (p) => (1 - p) * 78 * parallaxScale
  );
  const sceneScale = useTransform(
    smoothProgress,
    (p) => 1 + (1 - p) * 0.055 * parallaxScale
  );

  return (
    <section
      ref={sectionRef}
      id="closing"
      aria-label="Your Presence Matters to Us"
      className="invitation-scene relative w-full overflow-hidden min-h-[177.55vw] md:min-h-[clamp(920px,112svh,1180px)] lg:min-h-[clamp(960px,110svh,1220px)] flex flex-col justify-between"
      style={{
        background:
          "linear-gradient(180deg, #FBE5CA 0%, #FADCB3 8%, #FBE0BD 18%, #FBE5C9 30%, #FCEAD6 42%, #FCEEE1 54%, #FCE9D6 65%, #F7C688 78%, #FAD5A3 90%, #FBE5CA 100%)",
      }}
    >
      {/* Z2 — Atmospheric Faded Side Trees (Far Horizon Parallax Plane) */}
      <motion.div
        data-closing-layer="tree-left"
        aria-hidden="true"
        style={{ y: treesY, x: treeLeftX }}
        className="decorative-layer pointer-events-none absolute bottom-[21.5%] md:bottom-[23%] left-0 z-2 w-[21.5%] md:w-[15%] lg:w-[clamp(140px,12vw,210px)] will-change-transform"
      >
        <motion.div
          className="w-full origin-bottom-left"
          animate={prefersReducedMotion ? undefined : { rotate: [-1.0, 1.0, -1.0] }}
          transition={{ duration: 10.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <DecorativeImage
            assetId="closing-center-left-tree"
            decorative
            sizes="(max-width: 768px) 22vw, 210px"
            className="w-full"
          />
        </motion.div>
      </motion.div>

      <motion.div
        data-closing-layer="tree-right"
        aria-hidden="true"
        style={{ y: treesY, x: treeRightX }}
        className="decorative-layer pointer-events-none absolute bottom-[22%] md:bottom-[23.5%] right-0 z-2 w-[27%] md:w-[18.5%] lg:w-[clamp(170px,14.5vw,255px)] will-change-transform"
      >
        <motion.div
          className="w-full origin-bottom-right"
          animate={prefersReducedMotion ? undefined : { rotate: [0.95, -0.95, 0.95] }}
          transition={{ duration: 11.0, repeat: Infinity, ease: "easeInOut" }}
        >
          <DecorativeImage
            assetId="closing-center-right-tree"
            decorative
            sizes="(max-width: 768px) 27vw, 255px"
            className="w-full"
          />
        </motion.div>
      </motion.div>

      {/* Z5 — Upper-Left Maroon Zari Silk Drape & Upper-Right Flowering Branch */}
      <motion.div
        data-closing-layer="top-left-silk"
        aria-hidden="true"
        style={{ y: canopyY }}
        className="decorative-layer pointer-events-none absolute top-0 left-0 z-5 w-[39%] md:w-[27%] lg:w-[clamp(250px,21vw,375px)] will-change-transform"
      >
        <div className="w-full origin-top-left">
          <DecorativeImage
            assetId="closing-top-left-saree"
            decorative
            sizes="(max-width: 768px) 39vw, 375px"
            className="w-full"
          />
        </div>
      </motion.div>

      <motion.div
        data-closing-layer="top-right-floral"
        aria-hidden="true"
        style={{ y: canopyY }}
        className="decorative-layer pointer-events-none absolute top-0 right-0 z-5 w-[44.5%] md:w-[31%] lg:w-[clamp(285px,24vw,420px)] will-change-transform"
      >
        <motion.div
          className="w-full origin-top-right"
          animate={prefersReducedMotion ? undefined : { rotate: [-0.9, 0.9, -0.9] }}
          transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <DecorativeImage
            assetId="closing-top-right-floral"
            decorative
            sizes="(max-width: 768px) 45vw, 420px"
            className="w-full"
          />
        </motion.div>
      </motion.div>

      {/* Z10 — Central Heading, Thank-You Message, Dividers & With Love Signature */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 mx-auto flex w-full max-w-[820px] flex-col items-center text-center pt-[7.5vw] md:pt-14 lg:pt-16 px-5 will-change-transform"
      >
        {/* Lotus Ornament, "YOUR PRESENCE", "Matters to Us" */}
        <motion.div
          data-closing-layer="heading"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 1.05, ease: EASE_LUXURY }}
          className="flex w-full flex-col items-center"
        >
          <div
            aria-hidden="true"
            className="decorative-layer mb-[5.2vw] md:mb-6 w-[11vw] max-w-[56px] md:w-13"
          >
            <DecorativeImage
              assetId="closing-top-flower"
              decorative
              sizes="56px"
              className="w-full"
            />
          </div>

          <p className="font-invitation-heading text-maroon uppercase text-[clamp(0.72rem,3.35vw,1.1rem)] tracking-[0.26em] font-medium">
            Your Presence
          </p>

          <h2 className="mt-[2.2vw] md:mt-3 font-invitation-script text-maroon text-[clamp(2.45rem,12.2vw,4.9rem)] leading-[1.08] font-normal px-4 pt-[0.5vw] pb-[0.8vw] md:pt-1 md:pb-2">
            Matters to Us
          </h2>
        </motion.div>

        {/* Top Ornamental Divider */}
        <motion.div
          data-closing-layer="top-divider"
          aria-hidden="true"
          initial={{ opacity: 0, scaleX: 0.82 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.95, delay: 0.16, ease: EASE_LUXURY }}
          className="decorative-layer mt-[2.6vw] md:mt-4 mb-[4.5vw] md:mb-6 w-[46vw] max-w-[260px] md:w-60"
        >
          <DecorativeImage
            assetId="closing-text-divider"
            decorative
            sizes="260px"
            className="w-full"
          />
        </motion.div>

        {/* Thank-You Message */}
        <motion.p
          data-closing-layer="thank-you-message"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 1.1, delay: 0.28, ease: EASE_LUXURY }}
          className="max-w-[73vw] md:max-w-[500px] font-invitation-body text-maroon text-[clamp(0.84rem,3.8vw,1.22rem)] leading-[1.68]"
        >
          {config.closingMessage}
        </motion.p>

        {/* Bottom Ornamental Divider */}
        <motion.div
          data-closing-layer="bottom-divider"
          aria-hidden="true"
          initial={{ opacity: 0, scaleX: 0.82 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.95, delay: 0.4, ease: EASE_LUXURY }}
          className="decorative-layer mt-[5vw] md:mt-7 mb-[4.8vw] md:mb-6 w-[46vw] max-w-[260px] md:w-60"
        >
          <DecorativeImage
            assetId="closing-text-divider"
            decorative
            sizes="260px"
            className="w-full"
          />
        </motion.div>

        {/* Unified With Love Signature Graphic */}
        <motion.div
          data-closing-layer="with-love"
          initial={{ opacity: 0, y: 16, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 1.05, delay: 0.5, ease: EASE_LUXURY }}
          className="w-[36.5vw] max-w-[220px] md:w-52 select-none"
        >
          <DecorativeImage
            assetId="closing-with-love"
            decorative={false}
            alt={config.closingSignature}
            sizes="(max-width: 768px) 37vw, 220px"
            className="w-full"
          />
        </motion.div>
      </motion.div>

      {/* Z4 — Unified Ceremonial Elephants, Temple Gopuram, Brass Lamps & Reflective Pond (Foreground Parallax Plane) */}
      <div
        data-closing-layer="elephant-temple"
        className="relative z-4 mt-[-3.5vw] md:mt-[-28px] w-full flex justify-center overflow-x-clip"
      >
        <motion.div
          style={{ y: sceneY, scale: sceneScale }}
          className="w-[106%] sm:w-full max-w-[1600px] shrink-0 origin-bottom will-change-transform"
        >
          <DecorativeImage
            assetId="closing-bottom-elephant-temple"
            decorative={false}
            quality={90}
            sizes="(max-width: 640px) 106vw, (max-width: 1600px) 100vw, 1600px"
            className="block w-full h-auto"
          />
        </motion.div>
      </div>
    </section>
  );
}
