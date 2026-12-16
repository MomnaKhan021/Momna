// Saves a full-page picture of every store that has a URL to public/images/stores/<slug>.jpg.
// Run: npm install --no-save playwright && npx playwright install chromium && node scripts/capture-stores.mjs
import { mkdir, readFile } from "node:fs/promises";
import { chromium } from "playwright";

const source = await readFile(new URL("../data/projects.js", import.meta.url), "utf8");
const { projects } = await import("data:text/javascript," + encodeURIComponent(source));
const only = process.argv.slice(2);
const stores = projects.filter((p) => p.url && (!only.length || only.includes(p.slug)));
const MAX_HEIGHT = 9000; // very long pages are cut here to keep files small

await mkdir("public/images/stores", { recursive: true });
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const failed = [];

for (const store of stores) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 0.625, reducedMotion: "reduce" });
  const page = await context.newPage();
  try {
    const response = await page.goto(store.url, { waitUntil: "domcontentloaded", timeout: 60000 });
    if (!response || !response.ok()) throw new Error(`HTTP ${response?.status()}`);
    await page.waitForTimeout(5000);
    // Scroll through once so lazy images load.
    for (let y = 0; y < MAX_HEIGHT; y += 600) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.waitForTimeout(250);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(3000);
    // Hide pop-ups, cookie bars and chat bubbles (nothing is clicked or accepted). Keep the top header.
    await page.evaluate(() => {
      for (const el of document.querySelectorAll("body *")) {
        const style = getComputedStyle(el);
        if (style.position !== "fixed") continue;
        const box = el.getBoundingClientRect();
        const header = box.top <= 5 && box.height < 220;
        if (!header) el.style.setProperty("display", "none", "important");
      }
      document.documentElement.style.overflow = "visible";
      document.body.style.overflow = "visible";
    });
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    await page.screenshot({
      path: `public/images/stores/${store.slug}.jpg`,
      type: "jpeg",
      quality: 72,
      fullPage: true,
      clip: { x: 0, y: 0, width: 1280, height: Math.min(height, MAX_HEIGHT) },
    });
    console.log("saved", store.slug, height);
  } catch (error) {
    failed.push(store.slug);
    console.log("skipped", store.slug, error.message.split("\n")[0]);
  } finally {
    await context.close();
  }
}
await browser.close();
if (failed.length) console.log("Not captured:", failed.join(", "));
if (failed.length === stores.length) process.exit(1);
