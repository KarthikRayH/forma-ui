import { chromium } from "playwright-core";
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage();
  page.on("pageerror", (e) => console.log(e.message.slice(0, 320)));
  page.on("console", (m) => {
    if (["error", "warning"].includes(m.type()))
      console.log(m.text().slice(0, 220));
  });
  await page.goto("http://127.0.0.1:5173/", { waitUntil: "networkidle" });
  for (const [width, height] of [
    [1440, 950],
    [390, 844],
    [320, 680],
    [1100, 760],
  ]) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(400);
    await page.screenshot({ path: ".local/screen" + width + ".png" });
    console.log(width, await page.evaluate(() => document.body.scrollWidth));
  }
} finally {
  await browser.close();
}
