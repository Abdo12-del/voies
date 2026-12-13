import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { seedClassroom } from "./classroom-fixture";

const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
  { width: 320, height: 568 },
  { width: 844, height: 390 },
];

const TOTAL_SCENES = 40;

test("map anchors station 6 at the creators club and opens lesson 6", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await seedClassroom(page, 5);
  await page.goto("/#/map");

  const stop6 = page.locator('[data-station-button="6"]');
  await expect(stop6).toHaveAccessibleName(/نادي المبدعين/);
  await expect(page.locator(".city-current-copy")).toContainText("نادي المبدعين");
  await expect(
    page.locator('[data-station="6"] .city-landmark-label'),
  ).toHaveText("نادي المبدعين");

  const geometry = await page.evaluate(() => {
    const world = document.querySelector(".city-world")!.getBoundingClientRect();
    const marker = document
      .querySelector('[data-station="6"]')!
      .getBoundingClientRect();
    return {
      x: (marker.left + marker.width / 2 - world.left) / world.width,
      y: (marker.top + marker.height / 2 - world.top) / world.height,
    };
  });
  expect(geometry.x).toBeCloseTo(148 / 1584, 3);
  expect(geometry.y).toBeCloseTo(520 / 672, 3);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.screenshot({
    path: "artifacts/lesson-six/qa/map-station-6.png",
  });

  await stop6.click();
  await expect(page.locator(".current-start")).toBeFocused();
  await page.locator(".current-start").click();
  await expect(page).toHaveURL(/#\/lesson\/6$/);
  await expect(
    page.getByRole("heading", { name: "نلتقي كالعادة في المكتبة" }),
  ).toBeFocused();
});

test("library constraints lead Sami to suggest the creators club", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await seedClassroom(page, 5);
  await page.goto("/#/lesson/6");

  const next = page.getByRole("button", { name: "التالي", exact: true });
  const card = page.locator(".club-card");
  const shot = page.locator(".club-shot-bg");

  await expect(card).toContainText("إلقاءً واضحًا");
  await expect(card).toContainText("تنغيمًا معبّرًا");
  await expect(card).toContainText("لغة جسد صادقة");
  await expect(shot).toHaveCSS("background-image", /library-station-background\.webp/);

  await next.click();
  await expect(
    page.getByRole("heading", { name: "المسرح مغلق اليوم" }),
  ).toBeVisible();
  await expect(card).toContainText("أبوابه مغلقة اليوم");

  await next.click();
  await expect(
    page.getByRole("heading", { name: "لا نستطيع رفع أصواتنا" }),
  ).toBeVisible();
  await expect(card).toContainText("المكتبة هادئة");
  await expect(card).toContainText("لا يكون فيها ضجيج");

  for (let i = 0; i < 3; i++) await next.click();
  await expect(
    page.getByRole("heading", { name: "كنت أبحث عنكنّ!" }),
  ).toBeVisible();
  await expect(card).toContainText("ماذا تفعلن هنا؟");
  await expect(shot).toHaveCSS("background-image", /library-station-background\.webp/);

  await next.click();
  await expect(card).toContainText("المسرح مغلق");
  await expect(card).toContainText("المكتبة هادئة");

  await next.click();
  await expect(
    page.getByRole("heading", { name: "لديّ مكانٌ مناسب" }),
  ).toBeVisible();
  await expect(card).toContainText("نادي المبدعين");

  await next.click();
  await expect(
    page.getByRole("heading", { name: "إلى نادي المبدعين" }),
  ).toBeVisible();
  await expect(shot).toHaveCSS("background-image", /map-route-arrive\.webp/);

  await next.click();
  await expect(card).toContainText("يلتقي فيه الأطفال");
  await expect(card).toContainText("ليرسموا ويصنعوا");
  await expect(shot).toHaveCSS("background-image", /club-interior-wide\.webp/);
});

test("integrates projection, intonation and body language then completes the finale", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await seedClassroom(page, 5);
  await page.goto("/#/lesson/6");

  const next = page.getByRole("button", { name: "التالي", exact: true });
  const visited: string[] = [];

  for (let step = 0; step < TOTAL_SCENES; step++) {
    await expect(page.locator(".club-nav span")).toContainText(
      `المشهد ${step + 1} من ${TOTAL_SCENES}`,
    );
    const title = (await page.locator(".club-card h1").innerText()).trim();
    visited.push(title);

    const sceneImageSources = await page
      .locator(".club-shot img")
      .evaluateAll((images) =>
        images.map((image) => (image as HTMLImageElement).getAttribute("src")),
      );
    expect(sceneImageSources.length).toBeGreaterThan(0);
    expect(
      sceneImageSources.every((src) => src?.startsWith("/lesson-six/")),
    ).toBe(true);
    const imagesLoaded = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLImageElement>(".club-stage img")].every(
        (image) => image.complete && image.naturalWidth > 0,
      ),
    );
    expect(imagesLoaded).toBe(true);

    if (step === 11) {
      await expect(page.locator(".club-card")).toContainText("الحصة 15");
      await expect(page.locator(".club-guide")).toContainText("إلقاءٌ واضح");
      await expect(page.locator(".club-guide")).toContainText("تنغيمٌ معبّر");
      await expect(page.locator(".club-guide")).toContainText("لغة جسد صادقة");
    }
    if (step === 12) {
      await expect(page.locator(".club-card h1")).toHaveText("كلامٌ بلا ألوان");
      await expect(page.locator(".club-performer")).toHaveAttribute(
        "src",
        /sami-monotone\.webp/,
      );
    }
    if (step === 13) {
      await expect(page.locator(".club-card h1")).toHaveText(
        "الكلمات نفسها… بأداءٍ حي",
      );
      await expect(page.locator(".club-performer")).toHaveAttribute(
        "src",
        /sami-introducing\.webp/,
      );
    }
    if (step === 27) {
      await expect(page.locator(".club-card")).toContainText("الحصة 16");
      await expect(page.locator(".club-guide")).toContainText("البداية");
      await expect(page.locator(".club-guide")).toContainText("الوسط");
      await expect(page.locator(".club-guide")).toContainText("الخاتمة");
    }
    if (step === 28) {
      await expect(page.locator(".club-card h1")).toHaveText(
        "نبدأ بالتحية والتعريف",
      );
      const performers = page.locator(".club-performer");
      await expect(performers).toHaveCount(4);
      const sources = await performers.evaluateAll((images) =>
        images.map((image) => (image as HTMLImageElement).getAttribute("src")),
      );
      expect(sources).toEqual([
        "/lesson-six/cast/maryam-wave.webp",
        "/lesson-six/cast/sara-wave.webp",
        "/lesson-six/cast/laila-wave.webp",
        "/lesson-six/cast/friend-wave.webp",
      ]);
    }
    if (step < TOTAL_SCENES - 1) await next.click();
  }

  expect(visited).toEqual(
    expect.arrayContaining([
      "كنت أبحث عنكنّ!",
      "لديّ مكانٌ مناسب",
      "ثلاث مهارات في أداءٍ واحد",
      "مريم تجمع المهارات",
      "نغمةٌ تناسب المعنى",
      "سؤالٌ من الجمهور",
      "أجيب وأكمل حديثي",
      "سارة تقدّم نفسها وموضوعها",
      "سارة تسأل بنغمةٍ واضحة",
      "زميلة ليلى تقدّم فكرتها",
      "نغمةٌ وحركةٌ تساعدان المعنى",
      "ليلى تضيف إشارةً لطيفة",
      "نتدرّب معًا",
      "أستعدّ لأدائي الختامي",
      "نبدأ بالتحية والتعريف",
      "سارة تقدّم عرضها",
      "ليلى تجمع الصوت والحركة",
      "زميلة ليلى تكمل العرض",
      "سؤالٌ للجمهور",
      "مهارةٌ نفتخر بها",
      "خطوةٌ نتدرّب عليها",
      "صوتٌ واضح وجسدٌ معبّر",
    ]),
  );
  await expect(next).toBeDisabled();
  await expect(
    page.getByRole("heading", { name: "صوتٌ واضح وجسدٌ معبّر" }),
  ).toBeFocused();
  await expect(page.locator(".club-card")).toContainText("ألقين بوضوح");
  await expect(page.locator(".club-card")).toContainText("لوّنّ نغماتهنّ");
  await expect(page.locator(".club-card")).toContainText("لغة الجسد");

  await page.getByRole("button", { name: /إنهاء الحصة/ }).click();
  await expect(page).toHaveURL(/#\/map/);
  await expect(page.locator('[data-station="7"]')).toHaveClass(/is-current/);

  await page.goto("/#/lesson/6");
  await expect(page).toHaveURL(/#\/lesson\/6\?mode=review/);
  await expect(page.getByText("وضع المراجعة")).toBeVisible();
});

for (const viewport of VIEWPORTS) {
  test(`responsive layout and axe accessibility at ${viewport.width}x${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await seedClassroom(page, 5);
    await page.goto("/#/lesson/6");

    const checkLayout = async () =>
      page.evaluate(() => {
        const rect = (selector: string) =>
          document.querySelector<HTMLElement>(selector)!.getBoundingClientRect();
        const top = rect(".library-top");
        const card = rect(".club-card");
        const nav = rect(".club-nav");
        const guide = document
          .querySelector<HTMLElement>(".club-guide")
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

    const next = page.getByRole("button", { name: "التالي", exact: true });
    for (let i = 0; i < 11; i++) await next.click();
    await expect(page.locator(".club-guide")).toBeVisible();
    expect(await checkLayout()).toEqual({
      cardFits: true,
      navFits: true,
      topCardOverlap: false,
      cardNavOverlap: false,
      guideCardOverlap: false,
    });
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

    await page.keyboard.press("End");
    await expect(
      page.getByRole("heading", { name: "صوتٌ واضح وجسدٌ معبّر" }),
    ).toBeVisible();
    expect(await checkLayout()).toEqual({
      cardFits: true,
      navFits: true,
      topCardOverlap: false,
      cardNavOverlap: false,
      guideCardOverlap: false,
    });
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await page.screenshot({
      path: `artifacts/lesson-six/qa/lesson6-${viewport.width}x${viewport.height}.png`,
    });
  });
}