import { DecorativeImage } from "@/components/ui/DecorativeImage";
import type { AssetId } from "@/lib/asset-manifest";

export interface OrnamentDividerProps {
  readonly assetId: AssetId;
  readonly className?: string;
  readonly imageClassName?: string;
  readonly sizes?: string;
}

export function OrnamentDivider({
  assetId,
  className = "",
  imageClassName = "w-full h-auto",
  sizes = "(max-width: 768px) 60vw, 320px",
}: OrnamentDividerProps) {
  return (
    <div
      className={`flex items-center justify-center decorative-layer ${className}`.trim()}
      aria-hidden="true"
    >
      <DecorativeImage
        assetId={assetId}
        decorative
        sizes={sizes}
        className={imageClassName}
      />
    </div>
  );
}
