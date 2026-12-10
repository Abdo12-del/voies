import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { seedClassroom } from "./classroom-fixture";

for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }, { width: 320, height: 568 }, { width: 844, height: 390 }]) {
  test(`city navigation and accessibility ${viewport.width}x${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await seedClassroom(page);
    await page.goto('/#/map');
    await expect(page.locator('.city-art')).toBeVisible();
    await expect(page.locator('[data-station-button]')).toHaveCount(7);
    await expect(page.locator('[data-station="8"]')).toHaveCount(0);
    const stationNumbers = await page
      .locator(".city-stop-button")
      .evaluateAll((buttons) =>
        buttons.map((button) => button.textContent?.trim() ?? ""),
      );
    expect(stationNumbers).toEqual(
      Array.from({ length: 7 }, (_, index) => String(index + 1)),
    );
    const visibleRoutes = await page
      .locator(".city-route [data-route]")
      .evaluateAll((elements) => [
        ...new Set(elements.map((element) => element.getAttribute("data-route"))),
      ]);
    expect(visibleRoutes.sort()).toEqual([
      "club-local",
      "home-school-dots",
      "library-theatre",
      "theatre-plaza",
    ]);
    expect(
      await page
        .locator('.city-route [data-route="club-local"]')
        .first()
        .getAttribute("points"),
    ).toMatch(/^148(?:\.0+)?,520 210,585$/);
    await expect(page.locator('[data-station="1"]')).toHaveClass(/is-current/);
    await expect(page.locator('.city-current')).toContainText('الحصة 1');
    const rects = await page.evaluate(() => {
      const rect = (s: string) => document.querySelector<HTMLElement>(s)!.getBoundingClientRect();
      const a = rect('.city-current'), b = rect('.game-bar');
      return { fits: a.left >= 0 && a.right <= innerWidth && a.top >= 0 && a.bottom <= innerHeight, overlaps: a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top };
    });
    expect(rects).toEqual({ fits: true, overlaps: false });
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await page.getByRole('button', { name: 'المستوى الثاني', exact: true }).click();
    await expect(page.getByRole('button', { name: 'المستوى الثاني', exact: true })).toHaveAttribute('aria-pressed', 'true');
    await page.getByRole('button', { name: 'محطتي', exact: true }).click();
    await expect(page.getByRole('button', { name: 'المستوى الأول', exact: true })).toHaveAttribute('aria-pressed', 'true');
    await page.locator('[data-station-button="2"]').click();
    await expect(page.getByRole('dialog')).toContainText('لم تُفتح بعد');
    await page.keyboard.press('Escape');
    await page.locator('.current-start').click();
    await expect(page).toHaveURL(/#\/lesson\/1/);
  });
}

test('completed lessons can be reviewed and level navigation keeps progress', async ({ page }) => {
  await seedClassroom(page, 20);
  await page.goto('/#/map');
  await expect(page.locator('[data-station="21"]')).toHaveCount(0);
  await expect(page.locator('[data-station="20"]')).toHaveClass(/is-completed/);
  await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '20');
  await page.getByRole('button', { name: 'المستوى الأول', exact: true }).click();
  await page.locator('[data-station-button="1"]').click();
  await expect(page.getByRole('dialog')).toContainText('مراجعة الحصة');
  await page.getByRole('button', { name: 'مراجعة الحصة' }).click();
  await expect(page).toHaveURL(/#\/lesson\/1\?mode=review/);
});

for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }, { width: 320, height: 568 }, { width: 844, height: 390 }]) {
  test(`zoom controls stay usable and aligned at ${viewport.width}x${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await seedClassroom(page);
    await page.goto('/#/map');
    const world = page.locator('.city-world');
    const zoom = page.getByRole('group', { name: 'تقريب الخريطة وإبعادها' });
    const plus = zoom.getByRole('button', { name: 'تقريب الخريطة' });
    const minus = zoom.getByRole('button', { name: 'إبعاد الخريطة' });
    await expect(world).toHaveCSS('width', '1584px');
    await expect(minus).toBeDisabled();
    const zoomBox = (await zoom.boundingBox())!;
    for (const sel of ['.app-header .brand', '.header-tools', '.city-current', '.game-bar']) {
      const other = page.locator(sel);
      if (!await other.isVisible()) continue;
      const r = (await other.boundingBox())!;
      expect(zoomBox.x < r.x + r.width && zoomBox.x + zoomBox.width > r.x && zoomBox.y < r.y + r.height && zoomBox.y + zoomBox.height > r.y, `${sel} overlaps zoom`).toBe(false);
    }
    for (const width of [1980, 2376, 2772, 3168]) {
      await plus.click();
      await expect(world).toHaveCSS('width', `${width}px`);
    }
    await expect(plus).toBeDisabled();
    await minus.click();
    await expect(world).toHaveCSS('width', '2772px');
    const aligned = await page.evaluate(() => {
      const map = document.querySelector<HTMLElement>('.city-world')!.getBoundingClientRect();
      const stop = document.querySelector<HTMLElement>('[data-station="1"]')!.getBoundingClientRect();
      return { x: Math.abs((stop.left + stop.width / 2 - map.left) / map.width - 292 / 1584), y: Math.abs((stop.top + stop.height / 2 - map.top) / map.height - 201 / 672) };
    });
    expect(aligned.x).toBeLessThan(0.001);
    expect(aligned.y).toBeLessThan(0.001);
    await page.getByRole('button', { name: 'محطتي', exact: true }).click();
    await expect(page.locator('[data-station="1"]')).toBeVisible();
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
}

test('zoom keeps the viewed part of the city centred when scrolling permits', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 600 });
  await seedClassroom(page);
  await page.goto('/#/map');
  const viewport = page.locator('.city-viewport');
  await viewport.evaluate((el) => { el.scrollLeft = 550; el.scrollTop = 35; });
  const center = () => viewport.evaluate((el) => {
    const map = el.querySelector<HTMLElement>('.city-world')!;
    return [(el.scrollLeft + el.clientWidth / 2 - map.offsetLeft) / map.offsetWidth, (el.scrollTop + el.clientHeight / 2 - map.offsetTop) / map.offsetHeight];
  });
  const before = await center();
  await page.getByRole('button', { name: 'تقريب الخريطة' }).click();
  const after = await center();
  expect(Math.abs(before[0] - after[0])).toBeLessThan(0.002);
  expect(Math.abs(before[1] - after[1])).toBeLessThan(0.002);
});

test('all stops remain separately selectable at the widest view', async ({ page }) => {
  await seedClassroom(page);
  await page.goto('/#/map');
  const overlaps = await page.evaluate(() => {
    const stops = [...document.querySelectorAll<HTMLElement>('.city-stop')].map((el) => {
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2, id: el.dataset.station };
    });
    return stops.flatMap((a, i) => stops.slice(i + 1).filter((b) => Math.hypot(a.x - b.x, a.y - b.y) < 40).map((b) => `${a.id}/${b.id}`));
  });
  expect(overlaps).toEqual([]);
});

test('the home and school are distinct stops with only non-interactive dots between them', async ({ page }) => {
  await seedClassroom(page);
  await page.goto('/#/map');
  const dots = page.locator('.city-home-school .city-travel-dot');
  await expect(dots).toHaveCount(5);
  await expect(page.locator('.city-home-school')).not.toHaveClass(/is-complete/);
  await expect(dots.first()).toHaveCSS('fill', 'rgb(255, 248, 223)');
  await expect(page.locator('.city-home-school polyline, .city-home-school button, .city-home-school text')).toHaveCount(0);
  await expect(page.locator('[data-station-button]')).toHaveCount(7);
  await expect(page.locator('[data-station-button="1"]')).toHaveAccessibleName(/المنزل/);
  await expect(page.locator('[data-station-button="2"]')).toHaveAccessibleName(/المدرسة/);
  await expect(page.locator('.city-current-copy')).toContainText('المنزل');
  const geometry = await page.evaluate(() => {
    const a = document.querySelector('[data-station="1"]')!.getBoundingClientRect();
    const b = document.querySelector('[data-station="2"]')!.getBoundingClientRect();
    const waypoints = [...document.querySelectorAll('.city-travel-dot')].map(el => {
      const r = el.getBoundingClientRect(); return { x:r.x + r.width / 2, y:r.y + r.height / 2 };
    });
    const later = [...document.querySelectorAll('[data-station]')].slice(2).map(el => {
      const r = el.getBoundingClientRect(); return { x:r.x + r.width / 2, y:r.y + r.height / 2 };
    });
    return { separation:Math.hypot(a.x - b.x, a.y - b.y), unobstructed:waypoints.every(p => later.every(s => Math.hypot(p.x - s.x, p.y - s.y) > 25)) };
  });
  expect(geometry.separation).toBeGreaterThan(100);
  expect(geometry.unobstructed).toBe(true);
});

test('finishing lesson one colors the dots in order and keeps them colored on reload', async ({ page }) => {
  await page.emulateMedia({ reducedMotion:'no-preference' });
  await seedClassroom(page);
  await page.goto('/#/lesson/1');
  await expect(page.getByRole('heading', {name:'واجب الغد'})).toBeFocused();
  await page.keyboard.press('End');
  await page.getByRole('button', {name:/إنهاء الحصة/}).click();
  await expect(page).toHaveURL(/#\/map/);
  const path = page.locator('.city-home-school'), dots = path.locator('.city-travel-dot');
  await expect(path).toHaveClass(/is-animating/);
  await expect(dots.first()).toHaveCSS('animation-name', 'city-travel-arrival');
  await expect(dots.last()).toHaveCSS('animation-delay', '0.56s');
  await expect(path).toHaveClass(/is-complete/, {timeout:10000});
  await expect(dots.first()).toHaveCSS('fill', 'rgb(255, 202, 78)');
  await expect(dots.last()).toHaveCSS('fill', 'rgb(255, 202, 78)');
  await expect(page.locator('[data-station="2"]')).toHaveClass(/is-current/);
  await expect(page.locator('.city-current-copy')).toContainText('المدرسة');
  await page.reload();
  await expect(path).toHaveClass(/is-complete/);
  await expect(dots.last()).toHaveCSS('fill', 'rgb(255, 202, 78)');
  await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '1');
  await page.getByRole('button', {name:'إدارة الحصص'}).click();
  await page.getByRole('button', {name:'التراجع عن آخر حصة'}).click();
  await expect(path).not.toHaveClass(/is-complete/);
  await expect(dots.last()).toHaveCSS('fill', 'rgb(255, 248, 223)');
  await expect(page.locator('[data-station="1"]')).toHaveClass(/is-current/);
});

test('home-to-school dots turn colored without animation when motion is reduced', async ({ page }) => {
  await page.emulateMedia({ reducedMotion:'reduce' });
  await seedClassroom(page);
  await page.goto('/#/lesson/1');
  await expect(page.getByRole('heading', {name:'واجب الغد'})).toBeFocused();
  await page.keyboard.press('End');
  await page.getByRole('button', {name:/إنهاء الحصة/}).click();
  await expect(page.locator('.city-home-school')).toHaveClass(/is-complete/);
  await expect(page.locator('.city-travel-dot').last()).toHaveCSS('fill', 'rgb(255, 202, 78)');
});

test('the third stop is the library and leads from the map into its room', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await seedClassroom(page, 2);
  await page.goto('/#/map');
  const stop = page.locator('[data-station-button="3"]');
  await expect(stop).toHaveAccessibleName(/المكتبة/);
  await expect(page.locator('.city-current-copy')).toContainText('المكتبة');
  await stop.click();
  await expect(page.locator('.current-start')).toBeFocused();
  await page.locator('.current-start').click();
  await expect(page).toHaveURL(/#\/lesson\/3/);
  await page.getByRole('button', { name: 'التالي', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'إلى المكتبة' })).toBeVisible();
  await expect(page.locator('.library-stage')).toHaveCSS('background-image', /library-background\.webp/);
  await expect(page.locator('[data-person="maryam"] img')).toHaveAttribute('src', /walking/);
});

for (const viewport of [{width:1440,height:900}, {width:390,height:844}]) {
  test(`the fourth stop is the theatre at ${viewport.width}x${viewport.height}`, async ({page}) => {
    await page.setViewportSize(viewport);
    await seedClassroom(page, 3);
    await page.goto('/#/map');
    const stop=page.locator('[data-station-button="4"]');
    await expect(stop).toHaveAccessibleName(/المسرح/);
    await expect(page.locator('.city-current-copy')).toContainText('المسرح');
    await expect(page.locator('[data-station="4"] .city-landmark-label')).toHaveText('المسرح');
    const geometry=await page.evaluate(()=>{
      const world=document.querySelector('.city-world')!.getBoundingClientRect();
      const marker=document.querySelector('[data-station="4"]')!.getBoundingClientRect();
      return {x:(marker.x+marker.width/2-world.x)/world.width,y:(marker.y+marker.height/2-world.y)/world.height};
    });
    expect(geometry.x).toBeCloseTo(1350/1584,3);
    expect(geometry.y).toBeCloseTo(350/672,3);
    expect((await new AxeBuilder({page}).analyze()).violations).toEqual([]);
    await page.screenshot({path:`artifacts/theatre-review/map-${viewport.width}.png`});
    await stop.click(); await expect(page.locator('.current-start')).toBeFocused();
    await page.locator('.current-start').click();
    await expect(page).toHaveURL(/#\/lesson\/4/);
    await expect(page.getByRole('heading',{name:'أفكارنا جاهزة'})).toBeFocused();
    for(let i=0;i<4;i++) await page.getByRole('button',{name:'التالي',exact:true}).click();
    await expect(page.getByRole('heading',{name:'زيارة المسرح'})).toBeFocused();
    await expect(page.locator('.theatre-entry-scene')).toHaveCSS('background-image',/scene-exterior\.webp/);
  });
}

test('theatre remains locked before lesson four and can be reviewed after completion', async ({page}) => {
  await seedClassroom(page, 2);
  await page.goto('/#/map');
  const stop=page.getByRole('button',{name:/الحصة 4، المسرح، مغلقة/});
  await stop.click();
  await expect(page.getByRole('dialog')).toContainText('لم تُفتح بعد');
  await page.keyboard.press('Escape');
  await page.evaluate(() => localStorage.setItem('voies.classroom-progress.v1', JSON.stringify({version:1,completed:4,pendingCelebration:null})));
  await page.reload();
  await page.getByRole('button',{name:/الحصة 4، المسرح، مكتملة/}).click();
  await page.getByRole('button',{name:'مراجعة الحصة'}).click();
  await expect(page).toHaveURL(/#\/lesson\/4\?mode=review/);
  await expect(page.getByText('وضع المراجعة')).toBeVisible();
});

for (const completed of [0,2,3,4,20]) {
  test(`the map has no floating intro covering landmarks with ${completed} lessons completed`, async ({page})=>{
    await page.setViewportSize({width:390,height:844});
    await seedClassroom(page,completed);
    await page.goto('/#/map');
    await expect(page.locator('.city-intro')).toHaveCount(0);
    const map=page.locator('.city-viewport');
    await map.evaluate(el=>{el.scrollLeft=el.scrollWidth;});
    await expect(page.locator('[data-station="4"] .city-landmark-label')).toBeVisible();
    await page.screenshot({path:`artifacts/theatre-review/map-clear-${completed}.png`});
  });
}
