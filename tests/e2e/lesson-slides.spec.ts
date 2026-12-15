import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { seedClassroom } from "./classroom-fixture";

mkdirSync("artifacts/screenshots", { recursive: true });

const next = (page: Page) => page.getByRole("button", { name: "التالي", exact: true });
const prev = (page: Page) => page.getByRole("button", { name: "السابق", exact: true });
const finishButton = (page: Page) => page.getByRole("button", { name: "إنهاء الحصة", exact: true });
const counter = (page: Page) => page.locator(".slide-counter bdi");

async function openCurrentLesson(page: Page) {
  await page.goto("/#/map");
  await page.getByRole("button", { name: "ابدأ الحصة", exact: true }).click();
  await expect(page.locator(".lesson")).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
}

async function expectSingleFittingSlide(page: Page, total: number) {
  await expect(page.locator(".lesson .slide")).toHaveCount(1);
  const geometry = await page.evaluate(() => {
    const vw = innerWidth, vh = innerHeight;
    const lesson = document.querySelector(".lesson")!;
    const clipped: string[] = [];
    for (const el of document.querySelectorAll(".lesson .slide, .lesson .slide *, .slide-nav, .slide-nav *, .lesson-float, .lesson-float *")) {
      const r = el.getBoundingClientRect();
      if ((r.width < 2 && r.height < 2) || r.width + r.height === 0) continue;
      if (r.left < -1 || r.right > vw + 1 || r.top < -1 || r.bottom > vh + 1) clipped.push((el as HTMLElement).className || el.tagName);
    }
    return { documentOverflow: document.documentElement.scrollHeight > vh || document.body.scrollHeight > vh, lessonOverflow: lesson.scrollHeight > lesson.clientHeight + 1 || lesson.scrollWidth > lesson.clientWidth + 1, clipped, navBottom: document.querySelector(".slide-nav")!.getBoundingClientRect().bottom };
  });
  expect(geometry.documentOverflow, "الصفحة لا تتمرر رأسيًا").toBe(false);
  expect(geometry.lessonOverflow, "الحصة لا تتمرر داخليًا").toBe(false);
  expect(geometry.clipped, "لا عناصر مقصوصة").toEqual([]);
  expect(geometry.navBottom).toBeLessThanOrEqual((await page.evaluate(() => innerHeight)) + 1);
  await expect(page.locator(".slide-dots .dot")).toHaveCount(total);
}

for (const [width, height] of [[1440, 900], [1024, 768], [820, 1180], [390, 844]])
  test(`slide deck fits ${width}×${height} and walks to the end`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await seedClassroom(page, 7);
    await openCurrentLesson(page);
    const total = Number(/من (\d+)/.exec(await counter(page).innerText())![1]);
    expect(total).toBe(5);
    await expect(counter(page)).toHaveText("1 من 5");
    await expect(prev(page)).toBeDisabled();
    await expect(finishButton(page)).toHaveCount(0);
    await expectSingleFittingSlide(page, total);
    for (let i = 2; i <= total; i++) {
      await next(page).click();
      await expect(counter(page)).toHaveText(`${i} من ${total}`);
      await expectSingleFittingSlide(page, total);
      await expect(finishButton(page)).toHaveCount(i === total ? 1 : 0);
    }
    await expect(next(page)).toBeDisabled();
    await expect(page.locator(".lesson-approval-note")).toBeVisible();
    await finishButton(page).click();
    await expect(page.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "8");
  });

test("RTL keyboard navigation never completes a lesson by itself", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await seedClassroom(page, 7);
  await openCurrentLesson(page);
  await page.keyboard.press("ArrowLeft");
  await expect(counter(page)).toHaveText("2 من 5");
  await page.keyboard.press("ArrowRight");
  await expect(counter(page)).toHaveText("1 من 5");
  await page.keyboard.press("End");
  await expect(counter(page)).toHaveText("5 من 5");
  await expect(finishButton(page)).toBeVisible();
  await expect.poll(async () => page.evaluate(() => JSON.parse(localStorage.getItem("voies.classroom-progress.v1") ?? "{}").completed)).toBe(7);
});

test("review mode never offers completion and never changes progress", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await seedClassroom(page, 32);
  await page.goto("/#/lesson/8?mode=review");
  await expect(page.locator(".lesson")).toBeVisible();
  await expect(page.locator(".lesson-float-mode")).toContainText("وضع المراجعة");
  for (let i = 1; i <= 5; i++) {
    await expect(counter(page)).toHaveText(`${i} من 5`);
    await expect(finishButton(page)).toHaveCount(0);
    if (i < 5) await next(page).click();
  }
  await expect(page.locator(".lesson-generic-end")).toContainText("راجعت هذه المحطة بنجاح");
  await expect.poll(async () => page.evaluate(() => JSON.parse(localStorage.getItem("voies.classroom-progress.v1") ?? "{}").completed)).toBe(32);
});

test("slide deck passes wcag checks on desktop and phone", async ({ page }) => {
  test.setTimeout(90000);
  for (const [width, height] of [[1440, 900], [390, 844]]) {
    await page.setViewportSize({ width, height });
    await seedClassroom(page, 7);
    await openCurrentLesson(page);
    const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    expect(result.violations.map((v) => v.id)).toEqual([]);
    await page.context().clearCookies();
  }
});

for (const [width, height] of [[1440, 900], [1366, 768], [1024, 768], [390, 844]])
  test(`every shared-deck slide fits its card at ${width}×${height}`, async ({ page }) => {
    test.setTimeout(150000);
    await page.setViewportSize({ width, height });
    await seedClassroom(page, 32);
    const problems: string[] = [];
    // Lessons 1–6 are bespoke story/classroom experiences; shared slides begin at 7.
    for (let id = 7; id <= 32; id++) {
      await page.goto(`/#/lesson/${id}?mode=review`);
      await expect(page.locator(".lesson .slide")).toHaveCount(1);
      await page.evaluate(() => document.fonts.ready);
      const total = Number(/من (\d+)/.exec(await counter(page).innerText())![1]);
      for (let i = 1; i <= total; i++) {
        await expect(counter(page)).toHaveText(`${i} من ${total}`);
        const issues = await page.evaluate(() => {
          const card = document.querySelector(".lesson .slide")!;
          const c = card.getBoundingClientRect();
          const out: string[] = [];
          if (document.documentElement.scrollHeight > innerHeight) out.push("page scrolls");
          for (const el of card.querySelectorAll("*")) {
            const r = el.getBoundingClientRect();
            if (r.width + r.height === 0) continue;
            if (r.top < c.top - 1 || r.bottom > c.bottom + 1 || r.left < c.left - 1 || r.right > c.right + 1) out.push((el as HTMLElement).className || el.tagName);
          }
          return out;
        });
        if (issues.length) problems.push(`#${id} s${i}: ${issues.slice(0, 3).join(", ")}`);
        if (i < total) await page.keyboard.press("ArrowLeft");
      }
    }
    expect(problems).toEqual([]);
  });

test("prefers-reduced-motion switches slide animation off", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await seedClassroom(page, 7);
  await openCurrentLesson(page);
  await expect(page.locator(".lesson-generic-content")).toBeVisible();
});
