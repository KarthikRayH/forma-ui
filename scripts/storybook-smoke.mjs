import { chromium } from "playwright-core";
import { preview } from "vite";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const entries = Object.values(
  JSON.parse(readFileSync("storybook-static/index.json")).entries,
);
assert.equal(entries.filter((e) => e.type === "docs").length, 123);
assert.equal(
  entries.filter((e) => e.type === "story" && e.title.startsWith("Components/"))
    .length,
  615,
);
const server = await preview({
  configFile: false,
  build: { outDir: "storybook-static" },
  preview: { host: "127.0.0.1", port: 5199 },
});
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || "chrome",
});
try {
  const page = await browser.newPage();
  page.on("pageerror", (e) => console.log(e.message.slice(0, 250)));
  page.setDefaultTimeout(5000);
  for (const id of [
    "components-actions-button--default",
    "components-actions-button--docs",
    "components-actions-button--variants",
    "components-actions-button--playground",
    "components-forms-input--states",
    "components-overlays-dialog--dark",
    "components-utilities-richtexteditor--default",
  ]) {
    await page.goto(
      server.resolvedUrls.local[0] +
        "iframe.html?viewMode=" +
        (id.endsWith("docs") ? "docs" : "story") +
        "&id=" +
        id,
      { waitUntil: "networkidle" },
    );
    const text = await page.locator("body").innerText();
    console.log(id, text.slice(0, 100));
    assert(
      !text.includes("Unable to render") &&
        !text.includes("Failed to fetch") &&
        !text.includes("is not defined"),
    );
    if (id.endsWith("docs")) assert(text.includes("Usage"));
    else await page.locator("#storybook-root .fu-root").first().waitFor();
  }
} finally {
  await browser.close();
  await server.close();
}
