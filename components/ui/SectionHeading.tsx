import React from "react";
import { DecorativeImage } from "@/components/ui/DecorativeImage";
import { OrnamentDivider } from "@/components/ui/OrnamentDivider";
import type { AssetId } from "@/lib/asset-manifest";

export interface SectionHeadingProps {
  readonly as?: "h1" | "h2";
  readonly topLotusAssetId?: AssetId;
  readonly topLotusClassName?: string;
  readonly eyebrow?: string;
  readonly eyebrowPosition?: "above" | "below";
  readonly eyebrowClassName?: string;
  readonly dividerAssetId?: AssetId;
  readonly dividerClassName?: string;
  readonly title: React.ReactNode;
  readonly titleVariant?: "hero" | "section";
  readonly titleClassName?: string;
  readonly subtitle?: string;
  readonly subtitleClassName?: string;
  readonly bottomOrnamentAssetId?: AssetId;
  readonly bottomOrnamentClassName?: string;
  readonly className?: string;
}

export function SectionHeading({
  as: HeadingTag = "h2",
  topLotusAssetId,
  topLotusClassName = "w-14 md:w-16",
  eyebrow,
  eyebrowPosition = "above",
  eyebrowClassName = "",
  dividerAssetId,
  dividerClassName = "w-44 md:w-56 my-2",
  title,
  titleVariant = "section",
  titleClassName = "",
  subtitle,
  subtitleClassName = "",
  bottomOrnamentAssetId,
  bottomOrnamentClassName = "w-12 md:w-14 mt-3",
  className = "",
}: SectionHeadingProps) {
  const titleSizeClass =
    titleVariant === "hero" ? "text-hero-script" : "text-section-script";

  const eyebrowNode = eyebrow ? (
    <p
      className={`text-eyebrow text-maroon ${eyebrowClassName}`.trim()}
    >
      {eyebrow}
    </p>
  ) : null;

  const dividerNode = dividerAssetId ? (
    <OrnamentDivider
      assetId={dividerAssetId}
      imageClassName={dividerClassName}
    />
  ) : null;

  return (
    <header
      className={`flex flex-col items-center text-center ${className}`.trim()}
    >
      {topLotusAssetId ? (
        <div className="mb-3 decorative-layer" aria-hidden="true">
          <DecorativeImage
            assetId={topLotusAssetId}
            decorative
            sizes="96px"
            className={topLotusClassName}
          />
        </div>
      ) : null}

      {eyebrowPosition === "above" ? (
        <>
          {eyebrowNode}
          {dividerNode}
        </>
      ) : null}

      <HeadingTag
        className={`${titleSizeClass} font-invitation-script text-maroon ${titleClassName}`.trim()}
      >
        {title}
      </HeadingTag>

      {eyebrowPosition === "below" ? (
        <>
          {eyebrowNode}
          {dividerNode}
        </>
      ) : null}

      {subtitle ? (
        <p
          className={`text-body-copy text-maroon/95 max-w-xl mt-2 ${subtitleClassName}`.trim()}
        >
          {subtitle}
        </p>
      ) : null}

      {bottomOrnamentAssetId ? (
        <div className="decorative-layer" aria-hidden="true">
          <DecorativeImage
            assetId={bottomOrnamentAssetId}
            decorative
            sizes="80px"
            className={bottomOrnamentClassName}
          />
        </div>
      ) : null}
    </header>
  );
}
