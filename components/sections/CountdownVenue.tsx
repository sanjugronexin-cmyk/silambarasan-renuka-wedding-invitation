"use client";

import { motion } from "motion/react";
import { CountdownTimer } from "@/components/ui/CountdownTimer";
import { DecorativeImage } from "@/components/ui/DecorativeImage";
import { EASE_LUXURY, VIEWPORT_ONCE } from "@/lib/motion";
import type { WeddingConfig } from "@/lib/wedding-config";

export interface CountdownVenueSectionProps {
  readonly config: Pick<
    WeddingConfig,
    "timeZone" | "weddingDateTime" | "venue"
  >;
}

export function CountdownVenue({ config }: CountdownVenueSectionProps) {
  return (
    <section
      id="countdown-venue"
      aria-label="Countdown and Venue"
      className="invitation-scene relative w-full overflow-hidden min-h-[178.4vw] md:min-h-[clamp(960px,118svh,1220px)] lg:min-h-[clamp(940px,110svh,1160px)] flex flex-col justify-between"
      style={{
        background:
          "linear-gradient(180deg, #FBE5CA 0%, #FADBB3 6%, #FCE9D1 18%, #FBE4C8 30%, #FCECDC 48%, #FFF1DC 64%, #FBE0BD 88%, #FBE5CA 100%)",
      }}
    >
      {/* Z3 — Right-Center Faded Leafy Branch */}
      <div
        data-countdown-layer="right-center-leaf"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-[34.5%] md:top-[35%] lg:top-[33%] right-0 z-3 w-[15.5%] md:w-[11.5%] lg:w-[clamp(115px,9.5vw,175px)]"
      >
        <DecorativeImage
          assetId="countdown-right-center-leaf"
          decorative
          sizes="(max-width: 768px) 16vw, 175px"
          className="w-full"
        />
      </div>

      {/* Z4 — Lower Corner Stemmed & Supporting Florals */}
      <div
        data-countdown-layer="bottom-left-floral-2"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute bottom-[3.5%] md:bottom-[3%] left-0 z-4 w-[13%] md:w-[9.5%] lg:w-[clamp(95px,7.8vw,145px)]"
      >
        <DecorativeImage
          assetId="countdown-bottom-left-floral-2"
          decorative
          sizes="(max-width: 768px) 13vw, 145px"
          className="w-full"
        />
      </div>

      <div
        data-countdown-layer="bottom-right-floral"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute bottom-[4.4%] md:bottom-[4%] right-0 z-4 w-[27.5%] md:w-[19.5%] lg:w-[clamp(185px,15.5vw,275px)]"
      >
        <DecorativeImage
          assetId="countdown-bottom-right-floral"
          decorative
          sizes="(max-width: 768px) 28vw, 275px"
          className="w-full"
        />
      </div>

      {/* Z5 — Upper Hanging Floral Garlands & Lower-Left Ground Lotus Cluster */}
      <div
        data-countdown-layer="top-left-floral"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-0 left-0 z-5 w-[35%] md:w-[25%] lg:w-[clamp(230px,19vw,345px)]"
      >
        <DecorativeImage
          assetId="countdown-top-left-floral"
          decorative
          sizes="(max-width: 768px) 35vw, 345px"
          className="w-full"
        />
      </div>

      <div
        data-countdown-layer="top-right-floral"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute top-0 right-0 z-5 w-[37%] md:w-[26.5%] lg:w-[clamp(245px,20vw,365px)]"
      >
        <DecorativeImage
          assetId="countdown-top-right-floral"
          decorative
          sizes="(max-width: 768px) 37vw, 365px"
          className="w-full"
        />
      </div>

      <div
        data-countdown-layer="bottom-left-floral"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute bottom-0 left-0 z-5 w-[38%] md:w-[26.5%] lg:w-[clamp(240px,20vw,360px)]"
      >
        <DecorativeImage
          assetId="countdown-bottom-left-floral"
          decorative
          sizes="(max-width: 768px) 38vw, 360px"
          className="w-full"
        />
      </div>

      {/* Z6 — Lower-Right Maroon & Gold Brocade Silk Drape */}
      <div
        data-countdown-layer="bottom-right-silk"
        aria-hidden="true"
        className="decorative-layer pointer-events-none absolute bottom-0 right-0 z-6 w-[53%] md:w-[39%] lg:w-[clamp(340px,29vw,520px)]"
      >
        <DecorativeImage
          assetId="countdown-bottom-right-saree"
          decorative
          sizes="(max-width: 768px) 53vw, 520px"
          className="w-full"
        />
      </div>

      {/* Z10 — Central Countdown & Venue Editorial Composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-[920px] flex-col items-center text-center pt-[5.2vw] md:pt-12 lg:pt-14 pb-[21vw] md:pb-[clamp(140px,16vw,220px)]">
        {/* Lotus, "Countdown", "TO OUR WEDDING", Divider */}
        <motion.div
          data-countdown-layer="countdown-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 1.05, ease: EASE_LUXURY }}
          className="flex w-full flex-col items-center px-5"
        >
          <div className="flex w-full flex-col items-center">
            <div
              aria-hidden="true"
              className="decorative-layer mb-[1.8vw] md:mb-2.5 w-[9.5vw] max-w-[52px] md:w-12"
            >
              <DecorativeImage
                assetId="countdown-top-flower"
                decorative
                sizes="52px"
                className="w-full"
              />
            </div>

            <h2 className="font-invitation-script text-maroon text-[clamp(2.55rem,13.4vw,4.9rem)] leading-[1.06] font-normal px-4 pt-[0.4vw] pb-[0.6vw] md:pt-1 md:pb-1.5">
              Countdown
            </h2>
          </div>

          <div className="mt-[0.6vw] md:mt-1.5 flex w-full flex-col items-center">
            <p className="font-invitation-heading text-maroon uppercase text-[clamp(0.7rem,3.05vw,1.06rem)] tracking-[0.22em] font-medium">
              To Our Wedding
            </p>

            <div
              aria-hidden="true"
              className="decorative-layer mt-[2.2vw] md:mt-3 mb-[3.8vw] md:mb-6 w-[29vw] max-w-[190px] md:w-44"
            >
              <DecorativeImage
                assetId="countdown-text-divider"
                decorative
                sizes="190px"
                className="w-full"
              />
            </div>
          </div>
        </motion.div>

        {/* Four Ornamental Countdown Frames */}
        <CountdownTimer
          weddingDateTime={config.weddingDateTime}
          timeZone={config.timeZone}
        />

        {/* Venue Heading, Ornamental Frame & Directions Button */}
        <div className="mt-[8.5vw] md:mt-14 lg:mt-16 flex w-full flex-col items-center px-[5.5%] md:px-10">
          <motion.h3
            data-countdown-layer="venue-heading"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 1.0, ease: EASE_LUXURY }}
            className="font-invitation-script text-maroon text-[clamp(2.2rem,11.2vw,4.25rem)] leading-[1.08] font-normal px-4 pt-[0.5vw] pb-[1vw] md:pt-1 md:pb-2"
          >
            {config.venue.heading}
          </motion.h3>

          {/* Ornamental Venue Address Frame */}
          <motion.div
            data-countdown-layer="venue-frame"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 1.1, delay: 0.16, ease: EASE_LUXURY }}
            className="relative mt-[3.6vw] md:mt-6 w-full max-w-[660px] aspect-[2374/1086] flex items-center justify-center"
          >
            <div className="relative h-full w-full">
              <div
                aria-hidden="true"
                className="decorative-layer pointer-events-none absolute inset-0"
              >
                <DecorativeImage
                  assetId="countdown-address-frame"
                  decorative
                  sizes="(max-width: 768px) 89vw, 660px"
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Venue Pin, Name & Address Inside Frame */}
              <div
                data-countdown-layer="venue-information"
                className="relative z-1 flex h-full w-full flex-col items-center justify-start px-[11%] pt-[6.8%] pb-[8%]"
              >
                {/* Lightweight Decorative Maroon Location Pin */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 32"
                  fill="none"
                  className="w-[4.4vw] max-w-[26px] md:w-6 h-auto shrink-0"
                >
                  <path
                    d="M12 1C6.201 1 1.5 5.654 1.5 11.395c0 7.123 9.105 17.813 10.02 18.867a.64.64 0 0 0 .96 0C13.395 29.208 22.5 18.518 22.5 11.395 22.5 5.654 17.799 1 12 1Z"
                    fill="#580b10"
                  />
                  <circle cx="12" cy="11.4" r="3.9" fill="#fff3dd" />
                </svg>

                <h4 className="mt-[2.2%] font-invitation-heading italic font-medium text-maroon text-[clamp(1.06rem,5.1vw,1.95rem)] leading-tight">
                  {config.venue.name}
                </h4>

                <address className="mt-[2.2%] not-italic font-invitation-body text-maroon/95 text-[clamp(0.68rem,3vw,1.06rem)] leading-[1.48] max-w-[92%]">
                  {config.venue.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </div>
          </motion.div>

          {/* Ornamental Get Directions External Link Button */}
          <motion.div
            data-countdown-layer="directions-button"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.95, delay: 0.28, ease: EASE_LUXURY }}
            className="mt-[3.4vw] md:mt-7 flex justify-center w-full"
          >
            <a
              href={config.venue.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${config.venue.directionsLabel} to ${config.venue.name} on Google Maps`}
              className="group relative inline-flex items-center justify-center w-[62%] min-w-[212px] max-w-[360px] min-h-[44px] aspect-[1700/448] rounded-full focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-4 transition-transform duration-200 active:scale-[0.985]"
            >
              <span
                aria-hidden="true"
                className="decorative-layer pointer-events-none absolute inset-0"
              >
                <DecorativeImage
                  assetId="countdown-direction-bg"
                  decorative
                  sizes="(max-width: 768px) 62vw, 360px"
                  className="h-full w-full object-contain"
                />
              </span>

              <span className="relative z-1 inline-flex items-center justify-center gap-[2.2vw] md:gap-3 pb-[6.2%] px-5 font-invitation-heading italic font-medium text-cream text-[clamp(0.95rem,4.35vw,1.45rem)] leading-none tracking-[0.01em] whitespace-nowrap">
                <span>{config.venue.directionsLabel}</span>
                {/* Subtle Paper-Plane Navigation Arrow */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-[3.6vw] max-w-[20px] md:w-5 h-auto shrink-0 translate-y-[0.5px]"
                >
                  <path d="M21.426 2.574a1.25 1.25 0 0 0-1.3-.289L2.88 8.953a1.25 1.25 0 0 0-.062 2.31l6.87 2.944 2.944 6.87a1.25 1.25 0 0 0 2.31-.062l6.668-17.246a1.25 1.25 0 0 0-.184-1.195Z" />
                </svg>
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
