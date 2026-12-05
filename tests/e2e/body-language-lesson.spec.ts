import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { seedClassroom } from "./classroom-fixture";

const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
  { width: 320, height: 568 },
  { width: 844, height: 390 },
];

const TOTAL_SCENES = 37;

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

test("teaches all practical body-language movements with silent twins and alternating bench shots", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await seedClassroom(page, 4);
  await page.goto("/#/lesson/5");

  const forbiddenPattern = /كاميرا|عدسة|فيديو|استوديو|تسجيل|منطقة الحضور|الإيماءات/;
  const nextBtn = page.getByRole("button", { name: "التالي" });
  let benchScenesCount = 0;
  let guideScenesCount = 0;
  let sawPanToBench = false;
  let sawPanToPlaza = false;
  const visitedTitles: string[] = [];

  for (let step = 0; step < TOTAL_SCENES; step++) {
    await expect(page.locator(".plaza-nav span")).toContainText(
      `المشهد ${step + 1} من ${TOTAL_SCENES}`,
    );
    const stageClass = (await page.locator(".plaza-stage").getAttribute("class")) ?? "";
    if (stageClass.includes("is-bench-front")) benchScenesCount++;
    if (stageClass.includes("is-guide")) guideScenesCount++;
    if (stageClass.includes("is-panning-to-bench")) sawPanToBench = true;
    if (stageClass.includes("is-panning-to-plaza")) sawPanToPlaza = true;

    const title = (await page.locator(".plaza-card h1").innerText()).trim();
    visitedTitles.push(title);

    const speaker = (await page.locator(".plaza-speaker").innerText()).trim();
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

    if (step < TOTAL_SCENES - 1) {
      await nextBtn.click();
    }
  }

  expect(benchScenesCount).toBeGreaterThanOrEqual(6);
  expect(guideScenesCount).toBe(4);
  expect(sawPanToBench).toBe(true);
  expect(sawPanToPlaza).toBe(true);

  // Verify brother Sami appears in the final act with all 5 distinct poses right before the finale
  expect(visitedTitles.slice(-6)).toEqual([
    "مفاجأةٌ في ساحة المسرح!",
    "أخونا سامي هنا؟!",
    "لقد تعرّفتنّ على الشقيقَين!",
    "أحبّ عروض المسرح دائماً!",
    "فخورٌ بما تعلّمتنّه اليوم!",
    "صوتٌ واضح وجسدٌ صادق",
  ]);
  expect(visitedTitles).toEqual(
    expect.arrayContaining([
      "حركة الترحيب بلا حرفٍ واحد!",
      "حركة تعريف النفس: «أنا...»",
      "مفاجأةٌ في ساحة المسرح!",
      "أخونا سامي هنا؟!",
      "لقد تعرّفتنّ على الشقيقَين!",
      "حركات المشاعر: الفرح والدهشة!",
      "حركات المشاعر: التفكير والتعاطف!",
      "حركة «لا أعرف» بصدقٍ وهدوء!",
      "حركة الإشارة لشخصٍ بلطف!",
      "حركة الإشارة لشيءٍ في المكان!",
      "كيف نحرّك يدينا عند الحديث؟",
    ]),
  );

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
        const guide = document
          .querySelector<HTMLElement>(".plaza-guide")
          ?.getBoundingClientRect();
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
          guideCardOverlap: guide ? hit(guide, card) : false,
        };
      });

    const nextBtn = page.getByRole("button", { name: "التالي" });

    // Scene 2: Greeting wave
    await nextBtn.click();
    await expect(
      page.getByRole("heading", { name: "حركة الترحيب بلا حرفٍ واحد!" }),
    ).toBeVisible();
    expect(await checkNoOverlap()).toEqual({
      cardFits: true,
      navFits: true,
      topCardOverlap: false,
      cardNavOverlap: false,
      guideCardOverlap: false,
    });
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

    // Scene 6: Self-introduction ("أنا...")
    for (let i = 0; i < 4; i++) await nextBtn.click();
    await expect(
      page.getByRole("heading", { name: "حركة تعريف النفس: «أنا...»" }),
    ).toBeVisible();
    expect(await checkNoOverlap()).toEqual({
      cardFits: true,
      navFits: true,
      topCardOverlap: false,
      cardNavOverlap: false,
      guideCardOverlap: false,
    });

    // Scene 13: Emotions (joy & surprise)
    for (let i = 0; i < 7; i++) await nextBtn.click();
    await expect(
      page.getByRole("heading", { name: "حركات المشاعر: الفرح والدهشة!" }),
    ).toBeVisible();
    expect(await checkNoOverlap()).toEqual({
      cardFits: true,
      navFits: true,
      topCardOverlap: false,
      cardNavOverlap: false,
      guideCardOverlap: false,
    });

    // Scene 15: Emotions guide card
    await nextBtn.click();
    await nextBtn.click();
    await expect(
      page.getByRole("heading", { name: "كيف تظهر مشاعري في حركتي؟" }),
    ).toBeVisible();
    expect(await checkNoOverlap()).toEqual({
      cardFits: true,
      navFits: true,
      topCardOverlap: false,
      cardNavOverlap: false,
      guideCardOverlap: false,
    });
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

    // Scene 18: "لا أعرف" gesture
    for (let i = 0; i < 3; i++) await nextBtn.click();
    await expect(
      page.getByRole("heading", { name: "حركة «لا أعرف» بصدقٍ وهدوء!" }),
    ).toBeVisible();
    expect(await checkNoOverlap()).toEqual({
      cardFits: true,
      navFits: true,
      topCardOverlap: false,
      cardNavOverlap: false,
      guideCardOverlap: false,
    });

    // Scene 19: Gesture to person
    await nextBtn.click();
    await expect(
      page.getByRole("heading", { name: "حركة الإشارة لشخصٍ بلطف!" }),
    ).toBeVisible();
    expect(await checkNoOverlap()).toEqual({
      cardFits: true,
      navFits: true,
      topCardOverlap: false,
      cardNavOverlap: false,
      guideCardOverlap: false,
    });

    // Scene 20: Point to thing
    await nextBtn.click();
    await expect(
      page.getByRole("heading", { name: "حركة الإشارة لشيءٍ في المكان!" }),
    ).toBeVisible();
    expect(await checkNoOverlap()).toEqual({
      cardFits: true,
      navFits: true,
      topCardOverlap: false,
      cardNavOverlap: false,
      guideCardOverlap: false,
    });

    // Scene 32: Brother Sami's surprise arrival at the end!
    for (let i = 0; i < 12; i++) await nextBtn.click();
    await expect(
      page.getByRole("heading", { name: "مفاجأةٌ في ساحة المسرح!" }),
    ).toBeVisible();
    await expect(page.locator(".plaza-sami")).toBeVisible();
    expect(await checkNoOverlap()).toEqual({
      cardFits: true,
      navFits: true,
      topCardOverlap: false,
      cardNavOverlap: false,
      guideCardOverlap: false,
    });

    // Scene 33: Girls surprised on the bench looking directly at Sami
    await nextBtn.click();
    await expect(
      page.getByRole("heading", { name: "أخونا سامي هنا؟!" }),
    ).toBeVisible();
    expect(await checkNoOverlap()).toEqual({
      cardFits: true,
      navFits: true,
      topCardOverlap: false,
      cardNavOverlap: false,
      guideCardOverlap: false,
    });
    await page.screenshot({
      path: `artifacts/lesson-five/qa/shot-bench-surprised-${vp.width}x${vp.height}.png`,
    });

    // Scene 34: Sami greets & gestures toward the twin siblings (sami-greeting-twins)
    await nextBtn.click();
    await expect(
      page.getByRole("heading", { name: "لقد تعرّفتنّ على الشقيقَين!" }),
    ).toBeVisible();
    await expect(page.locator(".plaza-sami")).toHaveAttribute(
      "src",
      /sami-greeting-twins\.webp$/,
    );
    expect(await checkNoOverlap()).toEqual({
      cardFits: true,
      navFits: true,
      topCardOverlap: false,
      cardNavOverlap: false,
      guideCardOverlap: false,
    });
    if (vp.width === 1440) {
      await page.screenshot({
        path: `artifacts/lesson-five/qa/shot-sami-greeting-twins-1440x900.png`,
      });
    }

    // Scene 35: Sami gestures toward the theatre behind him (sami-theatre-regular)
    await nextBtn.click();
    await expect(
      page.getByRole("heading", { name: "أحبّ عروض المسرح دائماً!" }),
    ).toBeVisible();
    await expect(page.locator(".plaza-sami")).toHaveAttribute(
      "src",
      /sami-theatre-regular\.webp$/,
    );
    expect(await checkNoOverlap()).toEqual({
      cardFits: true,
      navFits: true,
      topCardOverlap: false,
      cardNavOverlap: false,
      guideCardOverlap: false,
    });
    if (vp.width === 1440) {
      await page.screenshot({
        path: `artifacts/lesson-five/qa/shot-sami-theatre-1440x900.png`,
      });
    }

    // Scene 36: Sami praises his sisters & friends (sami-introducing)
    await nextBtn.click();
    await expect(
      page.getByRole("heading", { name: "فخورٌ بما تعلّمتنّه اليوم!" }),
    ).toBeVisible();
    await expect(page.locator(".plaza-sami")).toHaveAttribute(
      "src",
      /sami-introducing\.webp$/,
    );
    expect(await checkNoOverlap()).toEqual({
      cardFits: true,
      navFits: true,
      topCardOverlap: false,
      cardNavOverlap: false,
      guideCardOverlap: false,
    });

    // Scene 37: Finale with Sami waving proudly alongside the twin siblings (sami-proud-wave)
    await nextBtn.click();
    await expect(
      page.getByRole("heading", { name: "صوتٌ واضح وجسدٌ صادق" }),
    ).toBeVisible();
    await expect(page.locator(".plaza-sami")).toHaveAttribute(
      "src",
      /sami-proud-wave\.webp$/,
    );
    expect(await checkNoOverlap()).toEqual({
      cardFits: true,
      navFits: true,
      topCardOverlap: false,
      cardNavOverlap: false,
      guideCardOverlap: false,
    });
    await page.screenshot({
      path: `artifacts/lesson-five/qa/shot-finale-${vp.width}x${vp.height}.png`,
    });
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
}
