/**
 * Dev screenshot harness: drives the installed Edge over the running site and
 * captures each section at a given viewport. Usage:
 *   npx tsx scripts/shoot.mts <outDir> [width] [height] [reduced]
 */
import { existsSync } from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";

const [outDir = ".", w = "1440", h = "900", reduced = ""] =
  process.argv.slice(2);
const width = Number(w);
const height = Number(h);

const edgePaths = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
];
const executablePath = edgePaths.find((p) => existsSync(p));
if (!executablePath) throw new Error("Edge not found");

const browser = await puppeteer.launch({
  executablePath,
  headless: true,
  args: ["--hide-scrollbars"],
  defaultViewport: { width, height },
});

const page = await browser.newPage();
if (reduced) {
  await page.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "reduce" },
  ]);
}
await page.goto("http://localhost:3000/", { waitUntil: "networkidle0" });

for (const id of ["home", "work", "about", "contact", "footer"]) {
  await page.evaluate((sectionId) => {
    const el =
      sectionId === "footer"
        ? document.querySelector("footer")
        : document.getElementById(sectionId);
    el?.scrollIntoView({
      behavior: "instant",
      block: sectionId === "footer" ? "end" : "start",
    });
  }, id);
  await new Promise((r) => setTimeout(r, 1600));
  const file = path.join(outDir, `shot-${id}-${width}.png`);
  await page.screenshot({ path: file as `${string}.png` });
  console.log(`wrote ${file}`);
}

await browser.close();
