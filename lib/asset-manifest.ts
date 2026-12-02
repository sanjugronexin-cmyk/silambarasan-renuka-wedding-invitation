export type AssetSection =
  | "hero"
  | "couple"
  | "wedding-schedule"
  | "gallery"
  | "countdown"
  | "closing";

export type AssetContentType = "decorative" | "meaningful";

export type AssetLayerRole =
  | "background"
  | "distant-scenery"
  | "architecture"
  | "ground-plane"
  | "foreground"
  | "framing"
  | "hanging-ornament"
  | "floral"
  | "silk-transition"
  | "portrait"
  | "ceremony-illustration"
  | "gallery-photo"
  | "ui-frame"
  | "divider"
  | "signature"
  | "unified-composition";

export type LoadingPriority = "critical" | "near" | "lazy";

export interface AssetEntry {
  readonly id: string;
  readonly section: AssetSection;
  readonly src: string;
  readonly optimizedSrc: string;
  readonly filename: string;
  readonly width: number;
  readonly height: number;
  readonly aspectRatio: number;
  readonly contentType: AssetContentType;
  readonly defaultAlt: string;
  readonly layerRole: AssetLayerRole;
  readonly loadingPriority: LoadingPriority;
  readonly unifiedComposition?: boolean;
}

function defineAsset(
  id: string,
  section: AssetSection,
  filename: string,
  width: number,
  height: number,
  layerRole: AssetLayerRole,
  options?: {
    contentType?: AssetContentType;
    defaultAlt?: string;
    loadingPriority?: LoadingPriority;
    unifiedComposition?: boolean;
  }
): AssetEntry {
  const webpFilename = filename.replace(/\.png$/i, ".webp");
  return {
    id,
    section,
    src: `/assets/${section}/${filename}`,
    optimizedSrc: `/assets-optimized/${section}/${webpFilename}`,
    filename,
    width,
    height,
    aspectRatio: Number((width / height).toFixed(4)),
    contentType: options?.contentType ?? "decorative",
    defaultAlt: options?.defaultAlt ?? "",
    layerRole,
    loadingPriority: options?.loadingPriority ?? "lazy",
    ...(options?.unifiedComposition ? { unifiedComposition: true } : {}),
  };
}

export const assetManifest = {
  // =========================================================================
  // SECTION 01: HERO (15 assets)
  // =========================================================================
  "hero-arch": defineAsset("hero-arch", "hero", "arch.png", 2944, 3042, "architecture", {
    loadingPriority: "critical",
  }),
  "hero-bg-temple": defineAsset("hero-bg-temple", "hero", "bg-temple.png", 2732, 1982, "distant-scenery", {
    loadingPriority: "critical",
  }),
  "hero-bottom-dec-left": defineAsset("hero-bottom-dec-left", "hero", "bottom-dec-left.png", 492, 1272, "floral", {
    loadingPriority: "near",
  }),
  "hero-bottom-dec-right": defineAsset("hero-bottom-dec-right", "hero", "bottom-dec-right.png", 530, 1368, "floral", {
    loadingPriority: "near",
  }),
  "hero-dec-bottom": defineAsset("hero-dec-bottom", "hero", "dec-bottom.png", 384, 252, "divider", {
    loadingPriority: "near",
  }),
  "hero-dec-center-line": defineAsset("hero-dec-center-line", "hero", "dec-center-line.png", 846, 94, "divider", {
    loadingPriority: "near",
  }),
  "hero-flower-left": defineAsset("hero-flower-left", "hero", "flower-left.png", 932, 1322, "floral", {
    loadingPriority: "near",
  }),
  "hero-flower-right": defineAsset("hero-flower-right", "hero", "flower-right.png", 882, 1182, "floral", {
    loadingPriority: "near",
  }),
  "hero-kalash-floor": defineAsset("hero-kalash-floor", "hero", "kalash-floor.png", 4396, 1174, "ground-plane", {
    loadingPriority: "critical",
  }),
  "hero-kalasham": defineAsset("hero-kalasham", "hero", "kalasham.png", 2498, 1266, "unified-composition", {
    contentType: "meaningful",
    defaultAlt: "Sacred golden kalasham flanked by lit brass lamps and flowers",
    loadingPriority: "critical",
    unifiedComposition: true,
  }),
  "hero-lamp-left": defineAsset("hero-lamp-left", "hero", "lamp-left.png", 424, 1052, "hanging-ornament", {
    loadingPriority: "near",
  }),
  "hero-lamp-right": defineAsset("hero-lamp-right", "hero", "lamp-right.png", 424, 1052, "hanging-ornament", {
    loadingPriority: "near",
  }),
  "hero-leaf-left": defineAsset("hero-leaf-left", "hero", "leaf-left.png", 770, 1384, "foreground", {
    loadingPriority: "near",
  }),
  "hero-leaf-right": defineAsset("hero-leaf-right", "hero", "leaf-right.png", 770, 1384, "foreground", {
    loadingPriority: "near",
  }),
  "hero-top-flower": defineAsset("hero-top-flower", "hero", "top-flower.png", 354, 256, "divider", {
    loadingPriority: "critical",
  }),

  // =========================================================================
  // SECTION 02: COUPLE (17 assets)
  // =========================================================================
  "couple-bottom-left-sec": defineAsset("couple-bottom-left-sec", "couple", "bottom-left-sec.png", 630, 548, "floral", {
    loadingPriority: "near",
  }),
  "couple-bottom-sec": defineAsset("couple-bottom-sec", "couple", "bottom-sec.png", 2776, 1028, "unified-composition", {
    loadingPriority: "near",
    unifiedComposition: true,
  }),
  "couple-canopy-foliage-right": defineAsset("couple-canopy-foliage-right", "couple", "canopy-foliage-right.png", 1258, 184, "floral", {
    loadingPriority: "near",
  }),
  "couple-center-left-flower": defineAsset("couple-center-left-flower", "couple", "center-left-flower.png", 316, 820, "floral"),
  "couple-center-right-flower": defineAsset("couple-center-right-flower", "couple", "center-right-flower.png", 368, 864, "floral"),
  "couple-common-divider": defineAsset("couple-common-divider", "couple", "common-divider.png", 768, 156, "divider"),
  "couple-divider": defineAsset("couple-divider", "couple", "divider.png", 106, 274, "divider"),
  "couple-hanging-bell": defineAsset("couple-hanging-bell", "couple", "hanging-bell.png", 666, 862, "hanging-ornament", {
    loadingPriority: "near",
  }),
  "couple-horizontal-dec-flower": defineAsset("couple-horizontal-dec-flower", "couple", "horizontal-dec-flower.png", 632, 138, "divider"),
  "couple-horizontal-dec": defineAsset("couple-horizontal-dec", "couple", "horizontal-dec.png", 526, 96, "divider"),
  "couple-temple-left": defineAsset("couple-temple-left", "couple", "temple-left.png", 422, 684, "distant-scenery"),
  "couple-temple-right": defineAsset("couple-temple-right", "couple", "temple-right.png", 524, 910, "distant-scenery"),
  "couple-thebride": defineAsset("couple-thebride", "couple", "thebride.png", 996, 1362, "portrait", {
    contentType: "meaningful",
    defaultAlt: "Portrait of the bride in traditional South Indian bridal saree and gold jewelry inside an ornamental frame",
    loadingPriority: "near",
  }),
  "couple-thegroom": defineAsset("couple-thegroom", "couple", "thegroom.png", 996, 1362, "portrait", {
    contentType: "meaningful",
    defaultAlt: "Portrait of the groom in traditional silk veshti and angavastram inside an ornamental frame",
    loadingPriority: "near",
  }),
  "couple-top-divider": defineAsset("couple-top-divider", "couple", "top-divider.png", 632, 640, "hanging-ornament"),
  "couple-top-flower": defineAsset("couple-top-flower", "couple", "top-flower.png", 354, 256, "divider"),
  "couple-top-left-foliage-saree": defineAsset("couple-top-left-foliage-saree", "couple", "top-left-foliage-saree.png", 1154, 1096, "silk-transition", {
    loadingPriority: "near",
  }),

  // =========================================================================
  // SECTION 03: WEDDING SCHEDULE (20 assets)
  // =========================================================================
  "schedule-bg-temple": defineAsset("schedule-bg-temple", "wedding-schedule", "bg-temple.png", 1686, 914, "distant-scenery"),
  "schedule-bottom-flower-left": defineAsset("schedule-bottom-flower-left", "wedding-schedule", "bottom-flower-left.png", 424, 776, "floral"),
  "schedule-bottom-flower-right": defineAsset("schedule-bottom-flower-right", "wedding-schedule", "bottom-flower-right.png", 474, 822, "floral"),
  "schedule-bottom-lamp": defineAsset("schedule-bottom-lamp", "wedding-schedule", "bottom-lamp.png", 1634, 960, "foreground"),
  "schedule-bottom-wall": defineAsset("schedule-bottom-wall", "wedding-schedule", "bottom-wall.png", 2732, 412, "ground-plane"),
  "schedule-common-divider": defineAsset("schedule-common-divider", "wedding-schedule", "common-divider.png", 768, 156, "divider"),
  "schedule-divider": defineAsset("schedule-divider", "wedding-schedule", "divider.png", 896, 106, "divider"),
  "schedule-flower": defineAsset("schedule-flower", "wedding-schedule", "flower.png", 172, 150, "floral"),
  "schedule-frame-divider": defineAsset("schedule-frame-divider", "wedding-schedule", "frame-divider.png", 394, 100, "divider"),
  "schedule-frame": defineAsset("schedule-frame", "wedding-schedule", "frame.png", 842, 1314, "ui-frame"),
  "schedule-hanging-lamp": defineAsset("schedule-hanging-lamp", "wedding-schedule", "hanging-lamp.png", 424, 1050, "hanging-ornament"),
  "schedule-kalyanam": defineAsset("schedule-kalyanam", "wedding-schedule", "kalyanam.png", 676, 536, "ceremony-illustration", {
    contentType: "meaningful",
    defaultAlt: "Sacred wedding homam fire and floral bowl illustration for Kalyana Mahotsavam",
  }),
  "schedule-lunch": defineAsset("schedule-lunch", "wedding-schedule", "lunch.png", 732, 392, "ceremony-illustration", {
    contentType: "meaningful",
    defaultAlt: "Traditional South Indian banana leaf wedding feast illustration for Reception and Lunch",
  }),
  "schedule-muhurtham": defineAsset("schedule-muhurtham", "wedding-schedule", "muhurtham.png", 620, 488, "ceremony-illustration", {
    contentType: "meaningful",
    defaultAlt: "Traditional turmeric vessel, mango leaves, and jasmine illustration for Muhurtham",
  }),
  "schedule-pillar-left": defineAsset("schedule-pillar-left", "wedding-schedule", "pillar-left.png", 686, 1366, "architecture"),
  "schedule-pillar-right": defineAsset("schedule-pillar-right", "wedding-schedule", "pillar-right.png", 738, 1366, "architecture"),
  "schedule-text-line": defineAsset("schedule-text-line", "wedding-schedule", "text-line.png", 300, 54, "divider"),
  "schedule-top-flower": defineAsset("schedule-top-flower", "wedding-schedule", "top-flower.png", 354, 256, "divider"),
  "schedule-tree-left": defineAsset("schedule-tree-left", "wedding-schedule", "tree-left.png", 632, 914, "distant-scenery"),
  "schedule-tree-right": defineAsset("schedule-tree-right", "wedding-schedule", "tree-right.png", 686, 868, "distant-scenery"),

  // =========================================================================
  // SECTION 04: GALLERY (15 assets)
  // =========================================================================
  "gallery-bottom-divider": defineAsset("gallery-bottom-divider", "gallery", "bottom-divider.png", 846, 140, "divider"),
  "gallery-bottom-flower": defineAsset("gallery-bottom-flower", "gallery", "bottom-flower.png", 980, 1190, "floral"),
  "gallery-bottom-right-temple": defineAsset("gallery-bottom-right-temple", "gallery", "bottom-right-temple.png", 998, 692, "distant-scenery"),
  "gallery-common-divider": defineAsset("gallery-common-divider", "gallery", "common-divider.png", 768, 156, "divider"),
  "gallery-1": defineAsset("gallery-1", "gallery", "gallery-1.png", 1082, 1384, "gallery-photo", {
    contentType: "meaningful",
    defaultAlt: "Smiling couple portrait in traditional South Indian attire inside an ornate gold frame",
  }),
  "gallery-2": defineAsset("gallery-2", "gallery", "gallery-2.png", 802, 1038, "gallery-photo", {
    contentType: "meaningful",
    defaultAlt: "Couple walking hand in hand down a sunlit garden pathway inside a gold arched frame",
  }),
  "gallery-3": defineAsset("gallery-3", "gallery", "gallery-3.png", 744, 990, "gallery-photo", {
    contentType: "meaningful",
    defaultAlt: "Traditional brass temple bells adorned with white jasmine garlands inside an arched frame",
  }),
  "gallery-4": defineAsset("gallery-4", "gallery", "gallery-4.png", 802, 988, "gallery-photo", {
    contentType: "meaningful",
    defaultAlt: "Lit traditional five-wick brass lamp with lotus flowers in a rectangular gold frame",
  }),
  "gallery-5": defineAsset("gallery-5", "gallery", "gallery-5.png", 970, 840, "gallery-photo", {
    contentType: "meaningful",
    defaultAlt: "Brass uruli bowl filled with pink lotuses and white flowers inside a scalloped frame",
  }),
  "gallery-6": defineAsset("gallery-6", "gallery", "gallery-6.png", 800, 988, "gallery-photo", {
    contentType: "meaningful",
    defaultAlt: "Floral-draped wedding mandapam hall inside a rectangular gold frame",
  }),
  "gallery-saree-bottom": defineAsset("gallery-saree-bottom", "gallery", "saree-bottom.png", 2876, 456, "silk-transition"),
  "gallery-top-flower": defineAsset("gallery-top-flower", "gallery", "top-flower.png", 354, 256, "divider"),
  "gallery-top-left-leaf": defineAsset("gallery-top-left-leaf", "gallery", "top-left-leaf.png", 580, 868, "distant-scenery"),
  "gallery-top-left-sareee": defineAsset("gallery-top-left-sareee", "gallery", "top-left-sareee.png", 1000, 1096, "silk-transition"),
  "gallery-top-right-leaf": defineAsset("gallery-top-right-leaf", "gallery", "top-right-leaf.png", 474, 1052, "distant-scenery"),

  // =========================================================================
  // SECTION 05: COUNTDOWN & VENUE (12 assets)
  // =========================================================================
  "countdown-address-frame": defineAsset("countdown-address-frame", "countdown", "address-frame.png", 2374, 1086, "ui-frame"),
  "countdown-bottom-left-floral-2": defineAsset("countdown-bottom-left-floral-2", "countdown", "bottom-left-floral-2.png", 350, 754, "floral"),
  "countdown-bottom-left-floral": defineAsset("countdown-bottom-left-floral", "countdown", "bottom-left-floral.png", 1042, 654, "floral"),
  "countdown-bottom-right-floral": defineAsset("countdown-bottom-right-floral", "countdown", "bottom-right-floral.png", 730, 680, "floral"),
  "countdown-bottom-right-saree": defineAsset("countdown-bottom-right-saree", "countdown", "bottom-right-saree.png", 1458, 500, "silk-transition"),
  "countdown-direction-bg": defineAsset("countdown-direction-bg", "countdown", "direction-bg.png", 1700, 448, "ui-frame"),
  "countdown-frame": defineAsset("countdown-frame", "countdown", "frame.png", 842, 1314, "ui-frame"),
  "countdown-right-center-leaf": defineAsset("countdown-right-center-leaf", "countdown", "right-center-leaf.png", 690, 922, "distant-scenery"),
  "countdown-text-divider": defineAsset("countdown-text-divider", "countdown", "text-divider.png", 670, 100, "divider"),
  "countdown-top-flower": defineAsset("countdown-top-flower", "countdown", "top-flower.png", 354, 256, "divider"),
  "countdown-top-left-floral": defineAsset("countdown-top-left-floral", "countdown", "top-left-floral.png", 1000, 776, "floral"),
  "countdown-top-right-floral": defineAsset("countdown-top-right-floral", "countdown", "top-right-floral.png", 1052, 776, "floral"),

  // =========================================================================
  // SECTION 06: CLOSING (8 assets)
  // =========================================================================
  "closing-bottom-elephant-temple": defineAsset(
    "closing-bottom-elephant-temple",
    "closing",
    "bottom-elephant-temple.png",
    3828,
    1880,
    "unified-composition",
    {
      contentType: "meaningful",
      defaultAlt: "Two ceremonial elephants flanking a South Indian temple beside a reflective lotus pond",
      unifiedComposition: true,
    }
  ),
  "closing-center-left-tree": defineAsset("closing-center-left-tree", "closing", "center-left-tree.png", 530, 876, "distant-scenery"),
  "closing-center-right-tree": defineAsset("closing-center-right-tree", "closing", "center-right-tree.png", 690, 922, "distant-scenery"),
  "closing-text-divider": defineAsset("closing-text-divider", "closing", "text-divider.png", 1104, 194, "divider"),
  "closing-top-flower": defineAsset("closing-top-flower", "closing", "top-flower.png", 354, 256, "divider"),
  "closing-top-left-saree": defineAsset("closing-top-left-saree", "closing", "top-left-saree.png", 1364, 1398, "silk-transition"),
  "closing-top-right-floral": defineAsset("closing-top-right-floral", "closing", "top-right-floral.png", 1274, 782, "floral"),
  "closing-with-love": defineAsset("closing-with-love", "closing", "with-love.png", 766, 392, "signature", {
    contentType: "meaningful",
    defaultAlt: "With Love",
    unifiedComposition: true,
  }),
} as const satisfies Record<string, AssetEntry>;

export type AssetId = keyof typeof assetManifest;

export const ALL_ASSETS: readonly AssetEntry[] = Object.values(assetManifest);

export const GALLERY_VISUAL_SLOTS = [
  { slot: "center-large", assetId: "gallery-1" as AssetId, revealGroup: 1 },
  { slot: "upper-left", assetId: "gallery-2" as AssetId, revealGroup: 2 },
  { slot: "upper-right", assetId: "gallery-3" as AssetId, revealGroup: 2 },
  { slot: "lower-left", assetId: "gallery-4" as AssetId, revealGroup: 3 },
  { slot: "lower-right", assetId: "gallery-6" as AssetId, revealGroup: 3 },
  { slot: "center-lower", assetId: "gallery-5" as AssetId, revealGroup: 4 },
] as const;

export function getAssetsBySection(section: AssetSection): readonly AssetEntry[] {
  return ALL_ASSETS.filter((asset) => asset.section === section);
}
