import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SOURCE_ROOT = path.join(ROOT, "public", "assets");
const OUTPUT_ROOT = path.join(ROOT, "public", "assets-optimized");
const SECTIONS = [
  "hero",
  "couple",
  "wedding-schedule",
  "gallery",
  "countdown",
  "closing",
];

// Large multi-thousand-pixel assets get a slightly capped max width so mobile and desktop
// receive crisp imagery without downloading unnecessary 4K textures.
const MAX_WIDTH_OVERRIDES = {
  "hero/kalash-floor.png": 2400,
  "hero/bg-temple.png": 2048,
  "hero/arch.png": 2048,
  "hero/kalasham.png": 1800,
  "couple/bottom-sec.png": 2048,
  "gallery/saree-bottom.png": 2048,
  "wedding-schedule/bottom-wall.png": 2048,
  "countdown/address-frame.png": 1800,
  "closing/bottom-elephant-temple.png": 2400,
};

async function optimizeAssets() {
  if (!fs.existsSync(SOURCE_ROOT)) {
    throw new Error(`Source asset directory not found: ${SOURCE_ROOT}`);
  }

  let totalOriginalBytes = 0;
  let totalOptimizedBytes = 0;
  let processedCount = 0;

  for (const section of SECTIONS) {
    const srcDir = path.join(SOURCE_ROOT, section);
    const outDir = path.join(OUTPUT_ROOT, section);

    if (!fs.existsSync(srcDir)) {
      throw new Error(`Missing section asset folder: ${srcDir}`);
    }

    fs.mkdirSync(outDir, { recursive: true });

    const files = fs
      .readdirSync(srcDir)
      .filter((file) => file.toLowerCase().endsWith(".png"))
      .sort();

    for (const file of files) {
      const relKey = `${section}/${file}`;
      const srcPath = path.join(srcDir, file);
      const outFile = file.replace(/\.png$/i, ".webp");
      const outPath = path.join(outDir, outFile);

      const originalStat = fs.statSync(srcPath);
      totalOriginalBytes += originalStat.size;

      const image = sharp(srcPath);
      const metadata = await image.metadata();
      const maxWidth = MAX_WIDTH_OVERRIDES[relKey];

      let pipeline = image;
      if (maxWidth && metadata.width && metadata.width > maxWidth) {
        pipeline = pipeline.resize({
          width: maxWidth,
          withoutEnlargement: true,
        });
      }

      await pipeline
        .webp({
          quality: 88,
          alphaQuality: 96,
          effort: 5,
        })
        .toFile(outPath);

      const optimizedStat = fs.statSync(outPath);
      totalOptimizedBytes += optimizedStat.size;
      processedCount += 1;

      const reduction = (
        ((originalStat.size - optimizedStat.size) / originalStat.size) *
        100
      ).toFixed(1);
      console.log(
        `${relKey} -> ${outFile}: ${(originalStat.size / 1024).toFixed(1)} KB -> ${(optimizedStat.size / 1024).toFixed(1)} KB (${reduction}% saved)`
      );
    }
  }

  const origMb = (totalOriginalBytes / 1024 / 1024).toFixed(2);
  const optMb = (totalOptimizedBytes / 1024 / 1024).toFixed(2);
  const totalSaved = (
    ((totalOriginalBytes - totalOptimizedBytes) / totalOriginalBytes) *
    100
  ).toFixed(1);

  console.log("\n--- Optimization Summary ---");
  console.log(`Processed PNGs: ${processedCount}`);
  console.log(`Original PNG total: ${origMb} MB`);
  console.log(`Optimized WebP total: ${optMb} MB`);
  console.log(`Total reduction: ${totalSaved}%`);
}

optimizeAssets().catch((err) => {
  console.error(err);
  process.exit(1);
});
