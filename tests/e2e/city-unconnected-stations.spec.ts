import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { seedClassroom } from "./classroom-fixture";

/** Centres of the seven visible stops and the two achievement marks on the 1584 × 672 artwork. */
const stopCentres: ReadonlyArray<readonly [number, number]> = [
  [292, 201], [418, 260], [300, 245], [1350, 350], [1265, 385], [148, 520], [210, 585],
];
const milestoneCentres: ReadonlyArray<readonly [number, number]> = [[460, 405], [1280, 490]];
/** Any element that could draw a link between two stops. */
const connectors = ".city-route, [data-route], .city-travel-dot, .city-world > svg";

const viewports = [
  { width: 1440, height: 900, name: "desktop" },
  { width: 390, height: 844, name: "phone" },
  { width: 320, height: 568, name: "small phone" },
  { width: 844, height: 390, name: "landscape phone" },
];

for (const viewport of viewports) {
  test(`separate stops keep the artwork, positions and marks on ${viewport.name} (${viewport.width}x${viewport.height})`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await seedClassroom(page);
    await page.goto("/#/map");
    await expect(page.locator(".city-art")).toBeVisible();
    await expect(page.locator(".city-art")).toHaveAttribute("src", "/city/city-map.webp");
    await expect(page.locator(".city-world")).toHaveCSS("width", "1584px");
    await expect(page.locator(".city-world")).toHaveCSS("height", "672px");
    await expect(page.locator(connectors)).toHaveCount(0);
    await expect(page.locator("[data-station-button]")).toHaveCount(7);
    await expect(page.locator(".city-milestone")).toHaveCount(2);

    const layout = await page.evaluate(() => {
      const world = document.querySelector<HTMLElement>(".city-world")!.getBoundingClientRect();
      const centre = (element: Element) => {
        const box = element.getBoundingClientRect();
        return [
          (box.left + box.width / 2 - world.left) / world.width,
          (box.top + box.height / 2 - world.top) / world.height,
        ];
      };
      return {
        stops: [1, 2, 3, 4, 5, 6, 7].map((id) =>
          centre(document.querySelector(`[data-station="${id}"]`)!),
        ),
        milestones: [...document.querySelectorAll(".city-milestone")].map(centre),
      };
    });
    stopCentres.forEach(([x, y], index) => {
      expect(layout.stops[index][0], `stop ${index + 1} x`).toBeCloseTo(x / 1584, 3);
      expect(layout.stops[index][1], `stop ${index + 1} y`).toBeCloseTo(y / 672, 3);
    });
    milestoneCentres.forEach(([x, y], index) => {
      expect(layout.milestones[index][0], `mark ${index + 1} x`).toBeCloseTo(x / 1584, 3);
      expect(layout.milestones[index][1], `mark ${index + 1} y`).toBeCloseTo(y / 672, 3);
    });
    await page.screenshot({ path: `artifacts/unconnected-map/screen-${viewport.width}x${viewport.height}.png` });
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });

  test(`separate stops stay interactive on ${viewport.name} (${viewport.width}x${viewport.height})`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await seedClassroom(page);
    await page.goto("/#/map");
    await expect(page.locator(connectors)).toHaveCount(0);

    // Arrow keys still move between the independent stops.
    await page.locator('[data-station-button="1"]').focus();
    await page.keyboard.press("ArrowRight");
    await expect(page.locator('[data-station-button="2"]')).toBeFocused();
    await page.keyboard.press("ArrowLeft");
    await expect(page.locator('[data-station-button="1"]')).toBeFocused();

    // A locked stop and an achievement mark still open their dialogs.
    await page.locator('[data-station-button="3"]').click();
    await expect(page.getByRole("dialog")).toContainText("لم تُفتح بعد");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await page.locator(".city-milestone").first().click();
    await expect(page.getByRole("dialog")).toContainText("سأصل إليها");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);

    // The current stop still opens lesson one (reduced motion skips the house animation).
    await page.locator(".current-start").click();
    await expect(page).toHaveURL(/#\/lesson\/1/);
    await expect(page.getByRole("heading", { name: "واجب الغد" })).toBeFocused();
  });
}

for (const viewport of [{ width: 1440, height: 900, name: "desktop" }, { width: 390, height: 844, name: "phone" }]) {
  test(`no connector reappears at any progress on ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await seedClassroom(page);
    await page.goto("/#/map");
    // The old map drew extra "completed" lines after lessons 4 and 6.
    for (const completed of [0, 1, 2, 4, 6, 16, 20, 32]) {
      await page.evaluate((count) => {
        localStorage.setItem("voies.classroom-progress.v1", JSON.stringify({ version: 1, completed: count, pendingCelebration: null }));
      }, completed);
      await page.reload();
      await expect(page.getByRole("progressbar")).toHaveAttribute("aria-valuenow", String(completed));
      await expect(page.locator(connectors)).toHaveCount(0);
      await expect(page.locator(".city-art")).toBeVisible();
      await expect(page.locator(".city-milestone")).toHaveCount(2);
    }
  });
}
