import Image from "next/image";
import { assetManifest, type AssetId } from "@/lib/asset-manifest";

export interface DecorativeImageProps {
  readonly assetId: AssetId;
  readonly className?: string;
  readonly sizes?: string;
  readonly alt?: string;
  readonly decorative?: boolean;
  readonly priority?: boolean;
  readonly useOptimized?: boolean;
  readonly quality?: number;
}

export function DecorativeImage({
  assetId,
  className = "",
  sizes = "100vw",
  alt,
  decorative,
  priority,
  useOptimized = true,
  quality = 88,
}: DecorativeImageProps) {
  const asset = assetManifest[assetId];
  const isDecorative =
    decorative ?? asset.contentType === "decorative";
  const resolvedAlt = isDecorative ? "" : (alt ?? asset.defaultAlt);
  const resolvedPriority =
    priority ?? asset.loadingPriority === "critical";
  const resolvedSrc = useOptimized ? asset.optimizedSrc : asset.src;

  return (
    <Image
      src={resolvedSrc}
      alt={resolvedAlt}
      width={asset.width}
      height={asset.height}
      sizes={sizes}
      quality={quality}
      priority={resolvedPriority}
      fetchPriority={resolvedPriority ? "high" : undefined}
      decoding={resolvedPriority ? "sync" : "async"}
      aria-hidden={isDecorative ? true : undefined}
      draggable={false}
      referrerPolicy="no-referrer"
      className={`h-auto max-w-full select-none ${className}`.trim()}
    />
  );
}
