import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { seedClassroom } from "./classroom-fixture";

const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
  { width: 320, height: 568 },
  { width: 844, height: 390 },
];

test("map anchors station 5 at the theatre plaza and opens lesson 5 cleanly", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await seedClassroom(page, 4);
  await page.goto("/#/map");

  const stop5 = page.locator('[data-station-button="5"]');
  await expect(stop5).toHaveAccessibleName(/ساحة العروض/);
  await expect(page.locator(".city-current-copy")).toContainText("ساحة العروض");
  await expect(
    page.locator('[data-station="5"] .city-landmark-label'),
  ).toHaveText("ساحة العروض");

  const geometry = await page.evaluate(() => {
    const world = document.querySelector(".city-world")!.getBoundingClientRect();
    const s5 = document
      .querySelector('[data-station="5"]')!
      .getBoundingClientRect();
    const l4 = document
      .querySelector('[data-station="4"] .city-landmark-label')!
      .getBoundingClientRect();
    const l5 = document
      .querySelector('[data-station="5"] .city-landmark-label')!
      .getBoundingClientRect();
    const labelOverlap =
      l4.left < l5.right &&
      l4.right > l5.left &&
      l4.top < l5.bottom &&
      l4.bottom > l5.top;
    return {
      x: (s5.left + s5.width / 2 - world.left) / world.width,
      y: (s5.top + s5.height / 2 - world.top) / world.height,
      labelOverlap,
    };
  });
  expect(geometry.x).toBeCloseTo(1265 / 1584, 3);
  expect(geometry.y).toBeCloseTo(385 / 672, 3);
  expect(geometry.labelOverlap).toBe(false);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

  await stop5.click();
  await expect(page.locator(".current-start")).toBeFocused();
  await page.locator(".current-start").click();
  await expect(page).toHaveURL(/#\/lesson\/5$/);
  await expect(
    page.getByRole("heading", { name: "في ساحة النافورة" }),
  ).toBeFocused();
});

test("alternates camera shots between puzzled girls on bench and silent twins without twins ever speaking", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await seedClassroom(page, 4);
  await page.goto("/#/lesson/5");

  const forbiddenPattern = /كاميرا|عدسة|فيديو|استوديو|تسجيل/;
  const nextBtn = page.getByRole("button", { name: "التالي" });
  let benchScenesCount = 0;
  let sawPanToBench = false;
  let sawPanToPlaza = false;

  for (let step = 0; step < 24; step++) {
    await expect(page.locator(".plaza-nav span")).toContainText(
      `المشهد ${step + 1} من 24`,
    );
    const stageClass = (await page.locator(".plaza-stage").getAttribute("class")) ?? "";
    if (stageClass.includes("is-bench-front")) benchScenesCount++;
    if (stageClass.includes("is-panning-to-bench")) sawPanToBench = true;
    if (stageClass.includes("is-panning-to-plaza")) sawPanToPlaza = true;

    const speaker = (await page.locator(".plaza-speaker").innerText()).trim();
    // Ensure neither Yasmin nor Yassin is ever credited as a spoken speaker without silent qualifier
    expect(["ياسمين", "ياسين", "ياسمين وياسين", "ياسين وياسمين"]).not.toContain(
      speaker,
    );

    const cardText = (await page.locator(".plaza-card").innerText()).trim();
    expect(cardText).not.toMatch(forbiddenPattern);
    await expect(
      page.locator(".plaza-lesson input, .plaza-lesson textarea, .plaza-lesson video"),
    ).toHaveCount(0);

    const imgsLoaded = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLImageElement>(".plaza-stage img")].every(
        (img) => img.complete && img.naturalWidth > 0,
      ),
    );
    expect(imgsLoaded).toBe(true);

    if (step < 23) {
      await nextBtn.click();
    }
  }

  expect(benchScenesCount).toBeGreaterThanOrEqual(6);
  expect(sawPanToBench).toBe(true);
  expect(sawPanToPlaza).toBe(true);
  await expect(nextBtn).toBeDisabled();
  await expect(
    page.getByRole("heading", { name: "صوتٌ واضح وجسدٌ صادق" }),
  ).toBeFocused();

  await page.getByRole("button", { name: /إنهاء الحصة/ }).click();
  await expect(page).toHaveURL(/#\/map/);
  await expect(page.locator('[data-station="6"]')).toHaveClass(/is-current/);

  await page.goto("/#/lesson/5");
  await expect(page).toHaveURL(/#\/lesson\/5\?mode=review/);
  await expect(page.getByText("وضع المراجعة")).toBeVisible();
});

for (const vp of VIEWPORTS) {
  test(`shot-reverse-shot responsive layout, framing and axe accessibility at ${vp.width}x${vp.height}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize(vp);
    await seedClassroom(page, 4);
    await page.goto("/#/lesson/5");

    const checkNoOverlap = async () =>
      page.evaluate(() => {
        const r = (sel: string) =>
          document.querySelector<HTMLElement>(sel)!.getBoundingClientRect();
        const top = r(".library-top");
        const card = r(".plaza-card");
        const nav = r(".plaza-nav");
        const hit = (a: DOMRect, b: DOMRect) =>
          a.left < b.right &&
          a.right > b.left &&
          a.top < b.bottom &&
          a.bottom > b.top;
        return {
          cardFits:
            card.left >= 0 &&
            card.right <= innerWidth &&
            card.top >= 0 &&
            card.bottom <= innerHeight,
          navFits:
            nav.left >= 0 &&
            nav.right <= innerWidth &&
            nav.top >= 0 &&
            nav.bottom <= innerHeight,
          topCardOverlap: hit(top, card),
          cardNavOverlap: hit(card, nav),
        };
      });

    // Scene 3: Reverse camera shot on puzzled girls seated on the wooden bench
    await page.getByRole("button", { name: "التالي" }).click();
    await page.getByRole("button", { name: "التالي" }).click();
    await expect(
      page.getByRole("heading", { name: "كيف سنتعلّم وهما صامتان؟!" }),
    ).toBeVisible();
    expect(await checkNoOverlap()).toEqual({
      cardFits: true,
      navFits: true,
      topCardOverlap: false,
      cardNavOverlap: false,
    });
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await page.screenshot({
      path: `artifacts/lesson-five/qa/shot-bench-puzzled-${vp.width}x${vp.height}.png`,
    });

    // Scene 4: Cut back to silent twins trying to explain without words
    await page.getByRole("button", { name: "التالي" }).click();
    await expect(
      page.getByRole("heading", { name: "لا كلام... راقبن بعيونكنّ!" }),
    ).toBeVisible();
    await expect(page.locator(".plaza-yasmin")).toBeVisible();
    await expect(page.locator(".plaza-yassin")).toBeVisible();
    expect(await checkNoOverlap()).toEqual({
      cardFits: true,
      navFits: true,
      topCardOverlap: false,
      cardNavOverlap: false,
    });
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await page.screenshot({
      path: `artifacts/lesson-five/qa/shot-twins-silent-explain-${vp.width}x${vp.height}.png`,
    });

    // Scene 8: Bench Aha discovery shot
    for (let i = 0; i < 4; i++) {
      await page.getByRole("button", { name: "التالي" }).click();
    }
    await expect(
      page.getByRole("heading", { name: "فهمنا الدرس الأوّل بلا كلمة!" }),
    ).toBeVisible();
    expect(await checkNoOverlap()).toEqual({
      cardFits: true,
      navFits: true,
      topCardOverlap: false,
      cardNavOverlap: false,
    });
    await page.screenshot({
      path: `artifacts/lesson-five/qa/shot-bench-aha-${vp.width}x${vp.height}.png`,
    });

    // Scene 14: Yassin framing Presence Zone silently
    for (let i = 0; i < 6; i++) {
      await page.getByRole("button", { name: "التالي" }).click();
    }
    await expect(
      page.getByRole("heading", { name: "ياسين يرسم مربّع الحضور في الهواء!" }),
    ).toBeVisible();
    await page.screenshot({
      path: `artifacts/lesson-five/qa/shot-twins-zone-${vp.width}x${vp.height}.png`,
    });
  });
}
