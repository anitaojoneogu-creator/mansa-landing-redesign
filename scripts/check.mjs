/**
 * Visual + accessibility check, driven by the locally installed Microsoft Edge
 * (playwright-core, channel "msedge"), so no browser download is needed.
 *
 *   npm run build && npm start      # serves ./out
 *   BASE_URL=http://localhost:3000 SHOTS_DIR=./.shots node scripts/check.mjs
 *
 * Produces full-page screenshots per viewport/theme/motion setting, an axe report,
 * CLS measured across a full scroll, and a few keyboard-interaction assertions.
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright-core";
import { AxeBuilder } from "@axe-core/playwright";

const BASE_URL = process.env.BASE_URL ?? "http://localhost:3000";
const SHOTS_DIR = path.resolve(process.env.SHOTS_DIR ?? ".shots");

const viewports = [
  { name: "mobile-375", width: 375, height: 812, isMobile: true, hasTouch: true },
  { name: "tablet-768", width: 768, height: 1024, isMobile: true, hasTouch: true },
  { name: "laptop-1024", width: 1024, height: 768 },
  { name: "desktop-1440", width: 1440, height: 900 },
  { name: "wide-1920", width: 1920, height: 1080 },
];

const variants = [
  { name: "light", colorScheme: "light", reducedMotion: "no-preference" },
  { name: "dark", colorScheme: "dark", reducedMotion: "no-preference", only: ["mobile-375", "desktop-1440"] },
  { name: "reduced", colorScheme: "light", reducedMotion: "reduce", only: ["mobile-375", "desktop-1440"] },
];

const clsScript = () => {
  window.__cls = 0;
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (!entry.hadRecentInput) window.__cls += entry.value;
    }
  }).observe({ type: "layout-shift", buffered: true });
};

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.8;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
    window.scrollTo(0, 0);
  });
}

const results = [];
await mkdir(SHOTS_DIR, { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });

for (const vp of viewports) {
  for (const variant of variants) {
    if (variant.only && !variant.only.includes(vp.name)) continue;
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
      isMobile: vp.isMobile ?? false,
      hasTouch: vp.hasTouch ?? false,
      colorScheme: variant.colorScheme,
      reducedMotion: variant.reducedMotion,
    });
    const page = await context.newPage();
    const consoleErrors = [];
    page.on("console", (msg) => msg.type() === "error" && consoleErrors.push(msg.text()));
    page.on("pageerror", (err) => consoleErrors.push(err.message));
    await page.addInitScript(clsScript);
    await page.goto(BASE_URL, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(900);

    const label = `${vp.name}-${variant.name}`;
    await page.screenshot({ path: path.join(SHOTS_DIR, `${label}-fold.png`) });
    await scrollThrough(page);
    const cls = await page.evaluate(() => window.__cls);
    const overflowX = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    // Per-section shots: scroll each into view so scroll-linked reveals play as a visitor sees them.
    if (variant.name === "light" || vp.name === "desktop-1440") {
      const sections = await page.locator("main > section, body > footer").all();
      for (const [index, section] of sections.entries()) {
        await section.scrollIntoViewIfNeeded();
        await page.evaluate(() => window.scrollBy(0, -window.innerHeight * 0.15));
        await page.waitForTimeout(250);
        await section.screenshot({ path: path.join(SHOTS_DIR, `${label}-s${index}.png`) });
      }
      await page.evaluate(() => window.scrollTo(0, 0));
    }
    await page.addStyleTag({ content: ".reveal, .reveal *, svg path { animation: none !important; }" });
    await page.screenshot({ path: path.join(SHOTS_DIR, `${label}-full.png`), fullPage: true });

    let violations = [];
    if (variant.name !== "reduced") {
      // Settle scroll-linked reveals first: they always end fully opaque, and axe
      // would otherwise measure contrast on elements caught mid-fade.
      await page.addStyleTag({ content: ".reveal { animation: none !important; }" });
      const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
      violations = axe.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        count: v.nodes.length,
        sample: v.nodes.slice(0, 3).map((n) => n.target.join(" ")),
      }));
    }

    results.push({ label, cls: Number(cls.toFixed(4)), overflowX, consoleErrors, violations });
    await context.close();
  }
}

/* ── Keyboard interaction checks ─────────────────────────────────────── */
const keyboard = [];
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto(BASE_URL, { waitUntil: "networkidle" });

  await page.keyboard.press("Tab");
  await page.waitForTimeout(300);
  const skip = await page.evaluate(() => {
    const el = document.activeElement;
    const rect = el.getBoundingClientRect();
    return { text: el.textContent, visible: rect.top >= 0 && rect.bottom > 0 };
  });
  await page.screenshot({ path: path.join(SHOTS_DIR, "kbd-skip-link.png"), clip: { x: 0, y: 0, width: 600, height: 120 } });
  keyboard.push({ check: "First Tab focuses visible skip link", pass: skip.text === "Skip to content" && skip.visible });

  await page.keyboard.press("Enter");
  const mainFocused = await page.evaluate(() => document.activeElement?.id === "main");
  keyboard.push({ check: "Skip link moves focus to <main>", pass: mainFocused });

  const firstTab = page.getByRole("tab").first();
  await firstTab.focus();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  const tabState = await page.evaluate(() => {
    const active = document.activeElement;
    const panel = document.getElementById(active.getAttribute("aria-controls"));
    return { selected: active.getAttribute("aria-selected"), label: active.textContent, panelVisible: !panel.hidden };
  });
  keyboard.push({ check: "Arrow keys move and select tabs (→ Research)", pass: tabState.selected === "true" && /Research/.test(tabState.label) && tabState.panelVisible });
  await page.keyboard.press("End");
  const endLabel = await page.evaluate(() => document.activeElement.textContent);
  keyboard.push({ check: "End selects last tab", pass: /Operations/.test(endLabel) });
  await page.locator("[role=tabpanel]:not([hidden])").scrollIntoViewIfNeeded();
  await page.screenshot({ path: path.join(SHOTS_DIR, "kbd-tabs-focus.png") });

  const pauseButton = page.getByRole("button", { name: /Pause the moving list/ });
  await pauseButton.click();
  const paused = await page.evaluate(() => document.querySelector("[data-paused]") !== null);
  keyboard.push({ check: "Ribbon pause button pauses motion", pass: paused && (await pauseButton.getAttribute("aria-pressed")) === "true" });
  await context.close();
}
{
  const context = await browser.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  await page.goto(BASE_URL, { waitUntil: "networkidle" });
  const trigger = page.getByRole("button", { name: "Open menu" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(SHOTS_DIR, "mobile-menu-open.png") });
  const open = await page.evaluate(() => document.querySelector("dialog")?.open);
  keyboard.push({ check: "Menu opens as modal dialog", pass: open === true });
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  const restored = await page.evaluate(() => document.activeElement?.textContent?.includes("Open menu"));
  keyboard.push({ check: "Esc closes menu and returns focus to trigger", pass: restored });
  await context.close();
}

await browser.close();

console.log("\n── Viewport results ──");
for (const r of results) {
  const v = r.violations.length ? r.violations.map((x) => `${x.id}(${x.impact}×${x.count}: ${x.sample.join(" | ")})`).join("; ") : "none";
  console.log(`${r.label.padEnd(24)} CLS ${String(r.cls).padEnd(7)} overflowX ${String(r.overflowX).padEnd(4)} errors ${r.consoleErrors.length}  axe: ${v}`);
  for (const e of r.consoleErrors) console.log(`   console: ${e}`);
}
console.log("\n── Keyboard ──");
for (const k of keyboard) console.log(`${k.pass ? "PASS" : "FAIL"}  ${k.check}`);
console.log(`\nScreenshots: ${SHOTS_DIR}`);
