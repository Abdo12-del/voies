import { expect, test } from "@playwright/test";
import { seedClassroom } from "./classroom-fixture";

test("the opening screen leads to the map without changing progress, and browser back returns to it", async ({ page }) => {
  await seedClassroom(page, 7);
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "رحلتي مع المتحدث الصغير" })).toBeVisible();
  await expect(page.locator(".planet-scene")).toBeVisible();
  await expect(page.locator(".map-viewport")).toHaveCount(0);
  await page.getByRole("button", { name: "افتح ميثاق أصدقائنا في الصف" }).click();
  const charter = page.getByRole("dialog", { name: "ميثاق أصدقائنا" });
  await expect(charter).toContainText("نحنُ أصدقاءُ، نتعلّمُ معًا");
  await expect(charter).toContainText("لا نسخرُ من أحدٍ، ولا نضحكُ عليه");
  await expect(charter).toContainText("قائدُ المجموعة يرحّب بكلّ فكرة");
  await charter.getByRole("button", { name: "سأكون صديقًا مشجّعًا" }).click();
  await expect(charter).toHaveCount(0);
  await page.locator(".journey-welcome-start").click();
  await expect(page).toHaveURL(/#\/map$/);
  await expect(page.getByRole("progressbar", { includeHidden: true })).toHaveAttribute("aria-valuenow", "7");
  await page.goBack();
  await expect(page.getByRole("heading", { name: "رحلتي مع المتحدث الصغير" })).toBeVisible();
  await page.goForward();
  await expect(page.locator(".map-viewport")).toBeVisible();
});

test("the workshop is a separate planet destination with its own map", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await seedClassroom(page);
  await page.goto("/");
  await page.getByRole("button", { name: /حيّ الورشة/ }).click();
  await expect(page.locator(".journey-world-location")).toContainText("حيّ الورشة");
  await page.locator(".journey-welcome-start").click();
  await expect(page).toHaveURL(/#\/workshop$/);
  await expect(page.locator(".workshop-map")).toBeVisible();
  await expect(page.locator(".map-viewport")).toHaveCount(0);
});

test("the standalone workshop page has separated hero text and scrollable content", async ({ page }) => {
  await page.setViewportSize({ width: 1568, height: 730 });
  await page.goto("/#/workshop");
  const pageSurface = page.locator(".workshop-page");
  await expect(pageSurface).toBeVisible();
  const eyebrow = await page.locator(".workshop-eyebrow").boundingBox();
  const title = await page.locator(".workshop-hero h1").boundingBox();
  expect(eyebrow).not.toBeNull();
  expect(title).not.toBeNull();
  expect(eyebrow!.y + eyebrow!.height).toBeLessThanOrEqual(title!.y);
  const sizes = await pageSurface.evaluate((element) => ({ client: element.clientHeight, scroll: element.scrollHeight }));
  expect(sizes.scroll).toBeGreaterThan(sizes.client);
  await pageSurface.evaluate((element) => { element.scrollTop = element.scrollHeight; });
  await expect(page.locator(".workshop-detail")).toBeInViewport();
});

test("direct lesson links and explicit map links bypass the welcome", async ({ page }) => {
  await seedClassroom(page);
  await page.goto("/#/lesson/1");
  await expect(page.locator(".sisters-lesson")).toBeVisible();
  await page.goto("/#/map");
  await expect(page.locator(".map-viewport")).toBeVisible();
});

test("normal motion flies from the planet into the map and restores focus", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await seedClassroom(page, 7);
  await page.goto("/");
  await page.locator(".journey-welcome-start").click();
  await expect(page.locator(".map-viewport")).toBeVisible({ timeout: 10000 });
  await expect(page.locator(".map-viewport")).toBeFocused();
  await expect(page.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "7");
  await expect(page.locator(".city-current")).toBeVisible();
  await expect(page.locator(".city-art")).toBeVisible();
});

test("reduced motion enters the map immediately", async ({ page }) => {
  await seedClassroom(page);
  await page.goto("/");
  await page.locator(".journey-welcome-start").click();
  await expect(page.locator(".map-viewport")).toBeVisible();
  await expect(page.locator(".is-map-arriving")).toHaveCount(0);
  await expect(page.locator(".map-viewport")).toBeFocused();
});

test("a saved celebration waits until the animated arrival finishes", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await seedClassroom(page, 16);
  await page.goto("/");
  await page.locator(".journey-welcome-start").click();
  await expect(page.locator(".is-map-arriving")).toHaveCount(1);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByRole("dialog")).toBeVisible({ timeout: 10000 });
});
