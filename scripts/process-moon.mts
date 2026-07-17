/**
 * One-time moon asset pipeline.
 *
 * Fetches photorealistic public-domain moon renders from NASA SVS "Dial-a-Moon"
 * (LRO/LROC data, https://svs.gsfc.nasa.gov/api/dialamoon/<iso-date>), bakes the
 * observatory warm grade into the pixels (so the site never needs a CSS filter on
 * a scroll-animated element), and emits AVIF/WebP renditions plus a typed manifest.
 *
 * Run: npm run assets:moon
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const CACHE = path.join(ROOT, "scripts", ".cache");
const OUT = path.join(ROOT, "public", "assets", "moon");
const OUT_PHASES = path.join(OUT, "phases");
const MANIFEST = path.join(ROOT, "lib", "assets", "moon-manifest.ts");

/** Full moon of 2024-01-25 — the hero disc. */
const HERO_DATE = "2024-01-25T12:00";
/** One lunation at ~phase-even intervals: new → waxing → full → waning. */
const PHASE_DATES = [
  "2024-01-11T12:00", // new moon
  "2024-01-15T12:00", // waxing crescent
  "2024-01-18T12:00", // first quarter
  "2024-01-21T12:00", // waxing gibbous
  "2024-01-25T12:00", // full moon
  "2024-01-29T12:00", // waning gibbous
  "2024-02-02T12:00", // last quarter
  "2024-02-06T12:00", // waning crescent
];

const HERO_SIZES = [480, 800, 1280, 1600];

interface DialAMoon {
  image: { url: string; width: number; height: number };
  diameter: number;
  phase: number;
}

async function fetchJson(url: string): Promise<DialAMoon> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} — ${url}`);
  return (await res.json()) as DialAMoon;
}

async function download(url: string, file: string): Promise<Buffer> {
  const cached = path.join(CACHE, file);
  if (existsSync(cached)) {
    console.log(`  cache hit  ${file}`);
    return readFile(cached);
  }
  console.log(`  fetching   ${url}`);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} — ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(cached, buf);
  return buf;
}

/** The observatory grade: gently lifted blacks, reduced saturation, warm cream tint. */
function grade(img: sharp.Sharp): sharp.Sharp {
  return img
    .linear(0.96, 6) // lift blacks slightly — velvet, not crushed
    .modulate({ saturation: 0.72 })
    .tint({ r: 236, g: 224, b: 204 }); // warm cream cast, matches --color-cream family
}

async function processHero() {
  console.log("Hero moon:");
  const meta = await fetchJson(
    `https://svs.gsfc.nasa.gov/api/dialamoon/${HERO_DATE}`,
  );
  // The API's `image` is a 730px preview; the same frame exists as a plain
  // (starless) 3840x2160 TIF one directory over.
  const tifUrl = meta.image.url
    .replace("730x730_1x1_30p", "3840x2160_16x9_30p/plain")
    .replace(".jpg", ".tif");
  const buf = await download(tifUrl, "hero.tif");

  // Moon is centered in the 16:9 frame; `diameter` is its pixel size at 2160p.
  const pad = 1.04;
  const side = Math.round(meta.diameter * pad);
  const left = Math.round(3840 / 2 - side / 2);
  const top = Math.round(2160 / 2 - side / 2);
  const disc = grade(
    sharp(buf).extract({ left, top, width: side, height: side }),
  );
  const master = await disc.png().toBuffer();

  for (const size of HERO_SIZES) {
    await sharp(master)
      .resize(size, size)
      .avif({ quality: 55 })
      .toFile(path.join(OUT, `moon-${size}.avif`));
    await sharp(master)
      .resize(size, size)
      .webp({ quality: 72 })
      .toFile(path.join(OUT, `moon-${size}.webp`));
    console.log(`  wrote      moon-${size}.{avif,webp}`);
  }

  const blur = await sharp(master)
    .resize(24, 24)
    .webp({ quality: 40 })
    .toBuffer();
  return { blurDataURL: `data:image/webp;base64,${blur.toString("base64")}` };
}

async function processPhases() {
  console.log("Phase set:");
  for (let i = 0; i < PHASE_DATES.length; i++) {
    const date = PHASE_DATES[i]!;
    const meta = await fetchJson(
      `https://svs.gsfc.nasa.gov/api/dialamoon/${date}`,
    );
    const buf = await download(meta.image.url, `phase-${i}.jpg`);
    // Tight square crop around the disc (the 730px preview letterboxes it),
    // then a circular alpha mask so phases sit cleanly on any background.
    const srcSide = meta.image.width;
    const cropSide = Math.round(srcSide * 0.87);
    const offset = Math.round((srcSide - cropSide) / 2);
    const mask = Buffer.from(
      `<svg width="160" height="160"><circle cx="80" cy="80" r="79" fill="#fff"/></svg>`,
    );
    await grade(
      sharp(buf).extract({
        left: offset,
        top: offset,
        width: cropSide,
        height: cropSide,
      }),
    )
      .resize(160, 160)
      .composite([{ input: mask, blend: "dest-in" }])
      .avif({ quality: 60 })
      .toFile(path.join(OUT_PHASES, `phase-${i}-160.avif`));
    console.log(
      `  wrote      phase-${i}-160.avif (illumination ${meta.phase.toFixed(1)}%)`,
    );
  }
}

async function writeManifest(hero: { blurDataURL: string }) {
  const src = `/**
 * Generated by scripts/process-moon.mts — do not edit by hand.
 * Source imagery: NASA SVS "Dial-a-Moon" (LRO/LROC), public domain.
 */
export const moonManifest = {
  credit: "Moon imagery: NASA Scientific Visualization Studio (LRO/LROC)",
  aspect: 1,
  sizes: [${HERO_SIZES.join(", ")}] as const,
  src: "/assets/moon/moon-1600.avif",
  srcSet: {
    avif: "${HERO_SIZES.map((s) => `/assets/moon/moon-${s}.avif ${s}w`).join(", ")}",
    webp: "${HERO_SIZES.map((s) => `/assets/moon/moon-${s}.webp ${s}w`).join(", ")}",
  },
  blurDataURL:
    "${hero.blurDataURL}",
  phases: [0, 1, 2, 3, 4, 5, 6, 7].map(
    (i) => \`/assets/moon/phases/phase-\${i}-160.avif\`,
  ),
} as const;
`;
  await writeFile(MANIFEST, src);
  console.log(`Manifest → ${path.relative(ROOT, MANIFEST)}`);
}

await mkdir(CACHE, { recursive: true });
await mkdir(OUT_PHASES, { recursive: true });
const hero = await processHero();
await processPhases();
await writeManifest(hero);
console.log("Done.");
