// Saves a full-page picture of every store that has a URL to public/images/stores/<slug>.jpg,
// and its logo to public/images/stores/logos/<slug>.png (listed in data/store-logos.json).
// Run: npm install --no-save playwright && npx playwright install chromium && node scripts/capture-stores.mjs
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const source = await readFile(new URL("../data/projects.js", import.meta.url), "utf8");
const { projects } = await import("data:text/javascript," + encodeURIComponent(source));
const only = process.argv.slice(2);
const stores = projects.filter((p) => p.url && (!only.length || only.includes(p.slug)));
const MAX_HEIGHT = 9000; // very long pages are cut here to keep files small

await mkdir("public/images/stores/logos", { recursive: true });
const logoFile = new URL("../data/store-logos.json", import.meta.url);
const logos = JSON.parse(await readFile(logoFile, "utf8").catch(() => "{}"));
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const failed = [];

for (const store of stores) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2, reducedMotion: "reduce" });
  const page = await context.newPage();
  try {
    const response = await page.goto(store.url, { waitUntil: "domcontentloaded", timeout: 60000 });
    if (!response || !response.ok()) throw new Error(`HTTP ${response?.status()}`);
    await page.waitForTimeout(5000);
    // Some themes scroll inside a full-height wrapper, so the page looks one screen tall. Unlock it.
    await page.evaluate(() => {
      document.documentElement.style.setProperty("height", "auto", "important");
      document.body.style.setProperty("height", "auto", "important");
      for (const el of document.querySelectorAll("body *")) {
        const style = getComputedStyle(el);
        if (!/(auto|scroll|hidden)/.test(style.overflowY)) continue;
        if (el.clientHeight < innerHeight * 0.8 || el.scrollHeight < el.clientHeight + 200) continue;
        el.style.setProperty("height", "auto", "important");
        el.style.setProperty("max-height", "none", "important");
        el.style.setProperty("overflow", "visible", "important");
      }
    });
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
    // Logo: the first visible image or SVG in the header (or the home link), with the colour behind it.
    const logo = await page.evaluateHandle(() => {
      const picks = [
        "header [class*=logo] img", "header [class*=logo] svg", "[class*=header] [class*=logo] img",
        "[class*=header] [class*=logo] svg", "header a[href='/'] img", "header a[href='/'] svg",
        "a[href='/'] img", "img[alt*=logo i]", "[class*=logo] img", "[class*=logo] svg",
      ];
      for (const sel of picks) {
        for (const el of document.querySelectorAll(sel)) {
          const b = el.getBoundingClientRect();
          if (b.width >= 40 && b.height >= 12 && b.top < 300 && b.width < 600) return el;
        }
      }
      return null;
    });
    const el = logo.asElement();
    const pinned = logos[store.slug]?.file.startsWith("http") || logos[store.slug]?.file.endsWith(".svg");
    if (el && !pinned) {
      const bg = await el.evaluate((node) => {
        for (let n = node; n && n.nodeType === 1; n = n.parentElement) {
          const c = getComputedStyle(n).backgroundColor;
          if (c && c !== "transparent" && !/rgba\(.*,\s*0\)$/.test(c)) return c;
        }
        return "rgb(255, 255, 255)";
      });
      await el.screenshot({ path: `public/images/stores/logos/${store.slug}.png` });
      logos[store.slug] = { file: `/images/stores/logos/${store.slug}.png`, bg };
    }
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    await page.screenshot({
      path: `public/images/stores/${store.slug}.jpg`,
      type: "jpeg",
      quality: 70,
      scale: "css",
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
await writeFile(logoFile, JSON.stringify(logos, null, 2) + "\n");
if (failed.length) console.log("Not captured:", failed.join(", "));
if (failed.length === stores.length) process.exit(1);
