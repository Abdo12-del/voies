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

test("the workshop travel uses fixed overhead scenes without scaling the screen", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await seedClassroom(page);
  await page.goto("/");
  await page.getByRole("button", { name: /حيّ الورشة/ }).click();
  await page.locator(".journey-welcome-start").click();
  const travel = page.locator(".journey-welcome.is-overhead-flight");
  await expect(travel).toBeVisible();
  await expect(travel.locator(".flight-image-current")).toHaveAttribute("src", /workshop-overhead-region/);
  await expect.poll(() => travel.evaluate((element) => getComputedStyle(element).transform)).toBe("matrix(1, 0, 0, 1, 0, 0)");
  await expect(page).toHaveURL(/#\/workshop$/, { timeout: 10000 });
  await expect(page.locator(".workshop-map")).toBeVisible();
});

test("the workshop mirrors the old map's full-screen HUD layout without clipping its station card", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1568, height: 730 });
  await page.goto("/#/workshop");
  await expect(page.locator(".workshop-map")).toBeVisible();
  await expect(page.locator(".workshop-days")).toBeVisible();
  await expect(page.locator(".workshop-current-card")).toBeInViewport();
  await expect(page.locator(".workshop-bottom-bar")).toBeInViewport();
  await page.locator(".workshop-stop").first().click();
  await expect(page.locator(".workshop-page.journey-active")).toBeVisible();
  const journey = page.locator(".workshop-entry-scene");
  const arrivalImage = journey.locator(".workshop-entry-frame-4");
  await expect(journey).toBeVisible();
  await expect(journey.locator(".workshop-entry-frame-1")).toHaveAttribute("src", /station-01-approach\.png$/);
  await expect(arrivalImage).toHaveAttribute("src", /station-01-inside-room\.png$/);
  const story = journey.locator(".workshop-story-card");
  await expect(story).toContainText("وصلنا إلى المحطة", { timeout: 10000 });
  const pose = journey.locator(".workshop-entry-characters img");
  await expect(pose).toHaveCount(1);
  await expect(pose.first()).toHaveAttribute("src", /friend-one-asks\.png$/);
  await story.getByRole("button", { name: "التالي" }).click();
  await expect(pose.first()).toHaveAttribute("src", /friend-two-signals\.png$/);
  await story.getByRole("button", { name: "التالي" }).click();
  await expect(pose.first()).toHaveAttribute("src", /friend-three-asks\.png$/);
  for (let beat = 0; beat < 4; beat += 1) await story.getByRole("button", { name: "التالي" }).click();
  await expect(pose.first()).toHaveAttribute("src", /friend-two-exits\.png$/);
  await story.getByRole("button", { name: "التالي" }).click();
  await expect(pose).toHaveCount(3);
  await expect(pose.nth(1)).toHaveAttribute("src", /friend-two-signals\.png$/);
  await story.getByRole("button", { name: "التالي" }).click();
  await expect(story).toContainText("تعلّمنا أن ندخل ونقف ونتكلم ونخرج بأمان");
  await expect(story.getByRole("button", { name: /العودة إلى الخريطة/ })).toBeVisible();
  const geometry = await page.evaluate(() => {
    const box = (selector: string) => {
      const element = document.querySelector<HTMLElement>(selector)!;
      const rect = element.getBoundingClientRect();
      return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
    };
    const card = box(".workshop-current-card"), bar = box(".workshop-bottom-bar");
    return {
      cardInsideViewport: card.left >= 0 && card.right <= innerWidth && card.top >= 0 && card.bottom <= innerHeight,
      barInsideViewport: bar.left >= 0 && bar.right <= innerWidth && bar.top >= 0 && bar.bottom <= innerHeight,
      cardOverlapsBar: card.left < bar.right && card.right > bar.left && card.top < bar.bottom && card.bottom > bar.top,
    };
  });
  expect(geometry).toEqual({ cardInsideViewport: true, barInsideViewport: true, cardOverlapsBar: false });
});

test("station two travels from its mapped building through the threshold into the listening room", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1568, height: 730 });
  await page.goto("/#/workshop");
  await page.locator(".workshop-stop").nth(1).click();
  const journey = page.locator(".workshop-entry-scene.station-2.arrived");
  await expect(journey).toBeVisible();
  await expect(journey.locator(".workshop-entry-frame-1")).toHaveAttribute("src", /station-02-approach\.png$/);
  await expect(journey.locator(".workshop-entry-frame-2")).toHaveAttribute("src", /station-02-threshold\.png$/);
  await expect(journey.locator(".workshop-entry-frame-3")).toHaveAttribute("src", /station-02-inside\.png$/);
  const story = journey.locator(".workshop-story-card");
  await expect(story).toContainText("كيف أُظهر لصديقي أنني أستمع إليه حقًا؟");
  const poses = journey.locator(".workshop-entry-characters img");
  await expect(poses).toHaveCount(3);
  await expect(poses.nth(0)).toHaveAttribute("src", /friend-three-seated-listens\.png$/);
  await expect(poses.nth(1)).toHaveAttribute("src", /friend-two-seated-listens\.png$/);
  await expect(poses.nth(2)).toHaveAttribute("src", /friend-one-seated-speaks\.png$/);
  await expect(journey.locator(".workshop-entry-characters")).toHaveClass(/is-seated/);
  await story.getByRole("button", { name: "التالي" }).click();
  await expect(story).toContainText("أتركه يكمل فكرته، ولا أقاطعه");
  await expect(poses).toHaveCount(3);
  await expect(poses.nth(0)).toHaveAttribute("src", /friend-three-seated-listens\.png$/);
  await expect(poses.nth(1)).toHaveAttribute("src", /friend-two-seated-speaks\.png$/);
  await expect(poses.nth(2)).toHaveAttribute("src", /friend-one-seated-listens\.png$/);
  await story.getByRole("button", { name: "التالي" }).click();
  await expect(story).toContainText("رأيت عصفورًا يبني عشه");
  await expect(poses.nth(0)).toHaveAttribute("src", /friend-three-seated-listens\.png$/);
  await expect(poses.nth(1)).toHaveAttribute("src", /friend-two-seated-speaks\.png$/);
  await expect(poses.nth(2)).toHaveAttribute("src", /friend-one-seated-listens\.png$/);
  await story.getByRole("button", { name: "التالي" }).click();
  await expect(poses.nth(0)).toHaveAttribute("src", /friend-three-seated-listens\.png$/);
  await expect(poses.nth(1)).toHaveAttribute("src", /friend-two-seated-listens\.png$/);
  await expect(poses.nth(2)).toHaveAttribute("src", /friend-one-seated-speaks\.png$/);
  for (let beat = 0; beat < 3; beat += 1) await story.getByRole("button", { name: "التالي" }).click();
  await expect(story).toContainText("تعلمت أن أنظر وأصغي حتى النهاية");
  await expect(story.getByRole("button", { name: /العودة إلى الخريطة/ })).toBeVisible();
  await story.getByRole("button", { name: "العودة إلى الخريطة" }).click();
  await expect(page.locator(".workshop-entry-scene")).toHaveCount(0);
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
