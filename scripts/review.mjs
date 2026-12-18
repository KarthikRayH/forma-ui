import { chromium } from "playwright-core";
import { createServer } from "vite";
import { readFileSync, mkdirSync } from "node:fs";
import assert from "node:assert/strict";
const catalog = JSON.parse(readFileSync("examples/catalog.json", "utf8"));
process.env.FORMA_TEST_DB = "memory";
const server = await createServer({
  server: { host: "127.0.0.1", port: 5198, strictPort: true },
  logLevel: "error",
});
await server.listen();
const base = server.resolvedUrls.local[0];
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || "chrome",
  headless: true,
});
const issues = new Set();
mkdirSync(".local", { recursive: true });
try {
  const ctx = await browser.newContext({
    reducedMotion: "reduce",
    permissions: ["clipboard-read", "clipboard-write"],
  });
  const page = await ctx.newPage();
  page.setDefaultTimeout(6500);
  page.on("pageerror", (e) => issues.add(e.message.slice(0, 200)));
  page.on("console", (m) => {
    if (
      m.type() === "error" ||
      (m.type() === "warning" && !m.text().includes("DevTools"))
    )
      issues.add(m.text().slice(0, 190));
  });
  const click = async (name, host = page) =>
    host.getByRole("button", { name, exact: true }).first().click();
  const link = async (name) =>
    page.getByRole("link", { name, exact: true }).first().click();
  const inspect = async (name, scope = "body") => {
    if (!(await page.evaluate(() => !!window.axe)))
      await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
    const result = await page.evaluate(async (scope) => {
      const results = await window.axe.run(document.querySelector(scope), {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"],
        },
        resultTypes: ["violations"],
      });
      return results.violations.map((v) => [
        v.id,
        v.nodes.length,
        v.nodes[0].target,
        v.nodes[0].failureSummary.slice(0, 230),
      ]);
    }, scope);
    for (const v of result) issues.add([name, ...v].join(" "));
  };
  const widthCheck = async (name) => {
    if (
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      )
    )
      issues.add("Overflow " + name);
  };
  await page.goto(base, { waitUntil: "networkidle" });
  await page.locator(".tile").first().waitFor();
  for (const width of [
    320, 375, 390, 412, 590, 591, 720, 721, 768, 940, 941, 1024, 1091, 1280,
    1440,
  ]) {
    await page.setViewportSize({ width, height: 900 });
    await widthCheck("Catalog " + width);
    if (width === 320 || width === 1440) await inspect("Catalog " + width);
  }
  await click("Save Button");
  await Promise.all([
    page.waitForResponse(
      (r) =>
        r.url().endsWith("preferences") &&
        r.request().postData()?.includes("astryx"),
    ),
    click("Astryx"),
  ]);
  await page.reload({ waitUntil: "networkidle" });
  assert.equal(
    await page
      .getByRole("button", { name: "Astryx", exact: true })
      .getAttribute("aria-pressed"),
    "true",
  );
  await page.getByRole("link", { name: /Saved/ }).first().click();
  await page.getByRole("heading", { name: "Saved", exact: true }).waitFor();
  assert.equal(await page.locator(".tile").count(), 1);
  await click("Unsave Button");
  await link("Components");
  await click("View code for Button");
  const dlg = page.locator(".detail");
  await inspect("Code preview", ".detail");
  await click("Copy code", dlg);
  assert.match(
    await page.evaluate(() => navigator.clipboard.readText()),
    /@forma-kit\/ui/,
  );
  await click("Preview", dlg);
  await page.screenshot({ path: ".local/detail.png" });
  for (const style of ["21st.dev", "UI UX Pro Max", "Mixed"]) {
    await click(style, dlg);
    await inspect(style, ".detail");
  }
  await click("Create project", dlg);
  await page.getByLabel("Project name").fill("Preview project");
  await click(
    "Create project",
    page.getByRole("dialog", { name: "New project" }),
  );
  await page.getByText("Project created").waitFor();
  await click("Mobile preview", dlg);
  await inspect("Button details", ".detail");
  await page.keyboard.press("Escape");
  await click("Customize theme");
  await page.getByRole("switch", { name: "Right to left" }).click();
  await page.keyboard.press("Escape");
  await widthCheck("RTL");
  await inspect("RTL");
  await click("Customize theme");
  await page.getByRole("switch", { name: "Right to left" }).click();
  await page.keyboard.press("Escape");
  await click("Appearance");
  await page.getByRole("menuitem", { name: "Dark" }).click();
  await page.waitForTimeout(250);
  await inspect("Dark");
  await page.screenshot({ path: ".local/dark.png" });
  await click("Appearance");
  await page.getByRole("menuitem", { name: "High contrast" }).click();
  await inspect("Contrast");
  await click("Appearance");
  await page.getByRole("menuitem", { name: "Light" }).click();
  await click("Mixed");
  await link("Examples");
  await page.getByText("Preview project", { exact: true }).waitFor();
  await click("New project");
  await page.getByLabel("Project name").fill("Browser test");
  await click("Create project");
  await page.getByText("Browser test", { exact: true }).waitFor();
  await click("Edit Browser test");
  await page.getByLabel("Project name").fill("Renamed");
  await click("Save changes");
  await page.getByText("Renamed", { exact: true }).waitFor();
  await page.reload({ waitUntil: "networkidle" });
  await page.getByText("Renamed", { exact: true }).waitFor();
  await inspect("Dashboard");
  await link("Docs");
  await inspect("Docs");
  await link("Components");
  await click("List view");
  await page.setViewportSize({ width: 320, height: 740 });
  await click("Open navigation");
  await inspect("Mobile navigation", "[role=dialog]");
  await page.keyboard.press("Escape");
  await click("Install");
  await widthCheck("Install");
  assert.equal(
    await page.locator('.install-modal pre[tabindex="0"]').count(),
    2,
  );
  await inspect("Install", "[role=dialog]");
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("link", { name: "Download package" }).click(),
  ]);
  assert.equal(download.suggestedFilename(), "forma-kit-ui-1.0.0.tgz");
  assert.equal(await download.failure(), null);
  await page.keyboard.press("Escape");
  if (!process.env.QUICK) {
    for (const [i, item] of catalog.entries()) {
      await click(item.title, page.locator(".catalog"));
      await dlg.waitFor();
      await page.locator(".detail .demo").waitFor();
      await page.waitForFunction(
        () =>
          !document.querySelector(".detail .demo > .fu-spinner") ||
          document.querySelector(".detail .demo-Spinner"),
      );
      await page.waitForTimeout(60);
      if (i % 25 === 0) console.log(i, item.title);
      const overflow = await dlg.evaluate((el) =>
        [el, ...el.querySelectorAll(".stage,.demo")]
          .filter((e) => e.scrollWidth > e.clientWidth + 2)
          .map((e) => [e.className, e.clientWidth, e.scrollWidth]),
      );
      if (overflow.length)
        issues.add(item.name + " 320px " + JSON.stringify(overflow));
      await inspect(item.name, ".detail");
      await click("Close", dlg);
      await dlg.waitFor({ state: "detached" });
    }
  }
} finally {
  console.log(issues.size + " findings");
  for (const issue of issues) console.log(issue);
  await browser.close();
  await server.close();
  if (issues.size) process.exitCode = 1;
}
