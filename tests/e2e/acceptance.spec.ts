import { expect, test } from "@playwright/test";
import { seedClassroom } from "./classroom-fixture";

const viewports = [
  { width: 1920, height: 1080 },
  { width: 1366, height: 768 },
  { width: 820, height: 1180 },
  { width: 390, height: 844 },
];

test.describe("ورشة دائرة السؤال", () => {
  for (const viewport of viewports) {
    test(`${viewport.width}×${viewport.height}: البوابة تفتح خريطة الورشة المستقلة`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto("/#/map");
      await expect(page.getByRole("button", { name: /افتح خريطة مدينة دائرة السؤال/ })).toBeVisible();
      await page.getByRole("button", { name: /افتح خريطة مدينة دائرة السؤال/ }).click();
      await expect(page.getByRole("heading", { name: /رحلةٌ تكبر فيها/ })).toBeVisible();
      await expect(page.getByRole("navigation", { name: "أيام الورشة" })).toBeVisible();
      await expect(page.locator(".workshop-stop")).toHaveCount(4);
      await expect(page.locator(".workshop-map-art")).toBeVisible();
    });
  }

  test("بطاقة المحطة تفتح مشهد الوصول ثم المشهد الداخلي", async ({ page }) => {
    await page.goto("/#/workshop");
    await page.getByRole("button", { name: "الحلقة 1: قواعدنا وإشاراتنا" }).click();
    await expect(page.getByRole("heading", { name: "قواعدنا وإشاراتنا" })).toBeVisible();
    await expect(page.getByRole("list", { name: "ألعاب الحلقة" }).getByRole("listitem")).toHaveCount(3);
    await page.getByRole("button", { name: /ادخل المحطة/ }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.getByRole("dialog").getByText("على الطريق إلى المحطة")).toBeVisible();
    await page.getByRole("button", { name: "داخل المحطة" }).click();
    await expect(page.getByRole("dialog").getByRole("button", { name: "داخل المحطة" })).toHaveClass(/chosen/);
    await expect(page.getByRole("dialog").locator("img")).toHaveAttribute("src", /station-01-interior/);
  });

  test("الدروس العامة من السابعة فما بعدها تعرض المحتوى وتتيح إنهاء الحصة", async ({ page }) => {
    await seedClassroom(page, 7);
    await page.goto("/#/map");
    await page.getByRole("button", { name: "ابدأ الحصة", exact: true }).click();
    await expect(page.getByRole("main", { name: /الحصة 8/ })).toBeVisible();
    await expect(page.locator(".lesson-generic-content")).toContainText("أتحدث");
    for (let i = 0; i < 4; i++) await page.getByRole("button", { name: "التالي", exact: true }).click();
    await expect(page.getByRole("button", { name: "إنهاء الحصة", exact: true })).toBeVisible();
    await page.getByRole("button", { name: "إنهاء الحصة", exact: true }).click();
    await expect(page).toHaveURL(/#\/map$/);
    await expect(page.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "8");
  });

  test("تبديل اليوم يعرض محطاته ومعلومات مجموع اليوم", async ({ page }) => {
    await page.goto("/#/workshop");
    await page.getByRole("button", { name: /اليوم الثالث/ }).click();
    await expect(page.locator(".workshop-stop")).toHaveCount(3);
    await expect(page.getByRole("button", { name: "الحلقة 11: أدائي النهائي" })).toBeVisible();
    await expect(page.getByText(/٣ حلقات · ٥١ دقيقة · العرض الأمامي/)).toBeVisible();
  });
});
