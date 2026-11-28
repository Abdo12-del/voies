import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { seedClassroom } from './classroom-fixture';
import { LIBRARY_STORY } from '../../src/data/libraryStory';

for (const viewport of [{width:1440,height:900},{width:820,height:1180},{width:390,height:844},{width:320,height:568},{width:844,height:390}]) {
  test(`classroom teacher stays on the platform at ${viewport.width}x${viewport.height}`, async ({page}) => {
    await page.setViewportSize(viewport); await seedClassroom(page,2); await page.goto('/#/lesson/3');
    const room = (await page.locator('.library-classroom-scene').boundingBox())!;
    const teacher = (await page.locator('.library-class-teacher').boundingBox())!;
    const card = (await page.locator('.library-card').boundingBox())!;
    expect(teacher.height / room.height).toBeCloseTo(.57, 2);
    expect((teacher.y + teacher.height - room.y) / room.height).toBeCloseTo(.72, 2);
    expect(teacher.x + teacher.width <= card.x || teacher.y + teacher.height <= card.y || teacher.y >= card.y + card.height).toBe(true);
  });

  test(`library scenes are legible and sequenced at ${viewport.width}x${viewport.height}`,async ({page}) => {
    await page.setViewportSize(viewport); await seedClassroom(page,2); await page.goto('/#/lesson/3');
    const next=page.getByRole('button',{name:'التالي',exact:true});
    for (const [i,scene] of LIBRARY_STORY.entries()) {
      await expect(page.getByRole('heading',{name:scene.title})).toBeFocused();
      await expect(page.locator('.library-dialogue')).toHaveText(scene.text);
      const layout = await page.evaluate(() => {
        const card=document.querySelector<HTMLElement>('.library-card')!, nav=document.querySelector('.library-nav')!, top=document.querySelector('.library-top')!;
        const c=card.getBoundingClientRect(),n=nav.getBoundingClientRect(),t=top.getBoundingClientRect();
        return {fits:c.top>=0 && c.bottom<=innerHeight && c.left>=0 && c.right<=innerWidth, clearNav:c.bottom<=n.top || c.top>=n.bottom || c.right<=n.left || c.left>=n.right, clearTop:c.top>=t.bottom || c.right<=t.left || c.left>=t.right, readable:card.scrollHeight<=card.clientHeight+1};
      });
      expect(layout.fits).toBe(true); expect(layout.clearNav).toBe(true); expect(layout.clearTop).toBe(true);
      if (!scene.activity || viewport.height > viewport.width) expect(layout.readable).toBe(true);
      const images=page.locator('.library-person img, .library-class-teacher');
      for (const image of await images.all()) await expect.poll(() => image.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
      if ([0,1,3,5,7,9,13,18,21,LIBRARY_STORY.length-1].includes(i)) await page.screenshot({path:`artifacts/library-review/${viewport.width}-${i}.png`});
      if ((i===9 || scene.activity) && (viewport.width===1440 || viewport.width===390)) expect((await new AxeBuilder({page}).analyze()).violations).toEqual([]);
      if (i<LIBRARY_STORY.length-1) await next.click();
    }
    await expect(page.getByRole('button',{name:'إنهاء الحصة'})).toBeVisible();
  });
}

test('story introduces seated pupils before the teacher and keeps him standing',async ({page}) => {
  await seedClassroom(page,2); await page.goto('/#/lesson/3');
  const next=page.getByRole('button',{name:'التالي',exact:true});
  await next.click();
  await expect(page.locator('[data-person="maryam"] img')).toHaveAttribute('src',/maryam-walking/);
  await expect(page.locator('[data-person="sara"] img')).toHaveAttribute('src',/sara-walking/);
  await expect(page.locator('[data-person="laila"]')).toHaveCount(0);
  await next.click();
  await expect(page.locator('[data-person="maryam"] img')).toHaveAttribute('src',/seated/);
  await next.click(); await next.click(); await next.click();
  await expect(page.locator('[data-person="laila"] img')).toHaveAttribute('src',/laila-walking/);
  await expect(page.locator('[data-person="friend"] img')).toHaveAttribute('src',/friend-walking/);
  await next.click();
  for (const id of ['maryam','sara','laila','friend']) await expect(page.locator(`[data-person="${id}"] img`)).toHaveAttribute('src',/seated/);
  await next.click();
  await expect(page.locator('[data-person="teacher"] img')).toHaveAttribute('src',/teacher-walking/);
  await next.click(); await expect(page.locator('[data-person="teacher"] img')).toHaveAttribute('src',/teacher-notice/);
  await next.click(); await expect(page.locator('[data-person="teacher"] img')).toHaveAttribute('src',/teacher-explain/);
  for (let i=10;i<LIBRARY_STORY.length;i++) {
    await next.click();
    await expect(page.locator('[data-person="teacher"] img')).not.toHaveAttribute('src',/seated/);
  }
});

test('optional notes survive back and forth without saving private text',async ({page}) => {
  await seedClassroom(page,2); await page.goto('/#/lesson/3');
  for(let i=0;i<21;i++) await page.getByRole('button',{name:'التالي',exact:true}).click();
  const answer=page.getByLabel('ما هوايتي؟'); await answer.fill('القراءة');
  await page.keyboard.press('End'); await expect(answer).toBeFocused(); // typing does not trigger scene shortcuts
  await page.getByRole('button',{name:'التالي',exact:true}).click();
  await expect(page.getByRole('region',{name:'كلماتك عن هوايتك'})).toContainText('القراءة');
  await page.getByRole('button',{name:'السابق',exact:true}).click();
  await expect(answer).toHaveValue('القراءة');
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain('القراءة');
  await page.keyboard.press('End');
  await expect(page.getByRole('button',{name:'إنهاء الحصة'})).toBeVisible();
  await page.getByRole('button',{name:'إنهاء الحصة'}).click();
  await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow','3');
});

test('review does not advance progress',async ({page}) => {
  await seedClassroom(page,3); await page.goto('/#/lesson/3?mode=review'); await page.keyboard.press('End');
  await expect(page.getByText('هذه مراجعة ولا تغيّر تقدّم الرحلة.')).toBeVisible();
  await expect(page.getByRole('button',{name:'إنهاء الحصة'})).toHaveCount(0);
  await page.locator('.library-card').getByRole('button',{name:'العودة إلى رحلتي'}).click();
  await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow','3');
});


test('characters retain their places when later visitors arrive and the assets have transparent corners',async ({page}) => {
  await page.setViewportSize({width:1440,height:900}); await seedClassroom(page,2); await page.goto('/#/lesson/3');
  const next=page.getByRole('button',{name:'التالي',exact:true});
  await next.click(); await next.click();
  const maryam=await page.locator('[data-person="maryam"]').boundingBox();
  const sara=await page.locator('[data-person="sara"]').boundingBox();
  for(let i=0;i<7;i++) await next.click();
  expect(await page.locator('[data-person="maryam"]').boundingBox()).toEqual(maryam);
  expect(await page.locator('[data-person="sara"]').boundingBox()).toEqual(sara);
  const imagePaths = await page.evaluate(() => Array.from(document.querySelectorAll<HTMLImageElement>('.library-person img')).map(img => img.src));
  const corners = await page.evaluate(async paths => Promise.all(paths.map(async path => {
    const img = new Image(); img.src=path; await img.decode();
    const c=document.createElement('canvas'); c.width=img.naturalWidth; c.height=img.naturalHeight;
    const ctx=c.getContext('2d')!; ctx.drawImage(img,0,0);
    return [[0,0],[c.width-1,0],[0,c.height-1],[c.width-1,c.height-1]].map(([x,y]) => ctx.getImageData(x,y,1,1).data[3]);
  })),imagePaths);
  for (const alpha of corners) expect(alpha).toEqual([0,0,0,0]);
});

test('the library opens through fixed illustrations and can be skipped without losing focus',async ({page}) => {
  await page.emulateMedia({reducedMotion:'no-preference'}); await seedClassroom(page,2); await page.goto('/#/lesson/3');
  await page.getByRole('button',{name:'التالي',exact:true}).click();
  const entry=page.getByRole('main',{name:'الانتقال إلى المكتبة'});
  await expect(entry).toBeVisible();
  const skip=entry.getByRole('button',{name:/تخطّي الانتقال/}); await expect(skip).toBeFocused();
  await expect(entry).toHaveClass(/is-playing/);
  await expect(entry.locator('.library-entry-frame')).toHaveCount(4);
  await expect(page.locator('.library-card')).toHaveCount(0);
  expect((await new AxeBuilder({page}).analyze()).violations).toEqual([]);
  await skip.click();
  await expect(entry).toHaveCount(0);
  await expect(page.getByRole('heading',{name:'إلى المكتبة'})).toBeFocused();
  await expect(page.locator('[data-person="maryam"] img')).toHaveAttribute('src',/maryam-walking/);
});

test('the doorway sequence completes automatically; reduced motion goes directly to the story',async ({page}) => {
  await page.emulateMedia({reducedMotion:'no-preference'}); await seedClassroom(page,2); await page.goto('/#/lesson/3');
  await page.getByRole('button',{name:'التالي',exact:true}).click();
  await expect(page.locator('.library-entry.is-playing')).toBeVisible();
  await expect(page.getByRole('heading',{name:'إلى المكتبة'})).toBeFocused({timeout:10000});
  await page.getByRole('button',{name:'السابق',exact:true}).click();
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.getByRole('button',{name:'التالي',exact:true}).click();
  await expect(page.locator('.library-entry')).toHaveCount(0);
  await expect(page.getByRole('heading',{name:'إلى المكتبة'})).toBeFocused();
});

test('a failed entrance image offers a direct path into the lesson',async ({page}) => {
  await page.route('**/lesson-three/entry/ajar.webp',route => route.abort());
  await page.emulateMedia({reducedMotion:'no-preference'}); await seedClassroom(page,2); await page.goto('/#/lesson/3');
  await page.getByRole('button',{name:'التالي',exact:true}).click();
  await expect(page.locator('.library-entry [role="status"]')).toContainText('تعذّر تحميل الانتقال');
  await page.getByRole('button',{name:/تخطّي الانتقال/}).click();
  await expect(page.getByRole('heading',{name:'إلى المكتبة'})).toBeFocused();
});

test('the three door frames retain the same façade and the open view comes from the story room',async ({page}) => {
  await page.goto('/#/map');
  const result=await page.evaluate(async () => {
    const load=async (path:string) => {const image=new Image();image.src=path;await image.decode();return image;};
    const [closed,ajar,open,room]=await Promise.all(['/lesson-three/entry/closed.webp','/lesson-three/entry/ajar.webp','/lesson-three/entry/open.webp','/lesson-three/library-background.webp'].map(load));
    const c=document.createElement('canvas');c.width=1376;c.height=768;const ctx=c.getContext('2d')!;
    const data=(image:HTMLImageElement) => {ctx.clearRect(0,0,c.width,c.height);ctx.drawImage(image,0,0);return ctx.getImageData(0,0,c.width,c.height).data;};
    const a=data(closed), b=data(ajar), d=data(open); let outside=0,doorChanges=0;
    for(let y=0;y<c.height;y++) for(let x=0;x<c.width;x++) {
      const i=(y*c.width+x)*4;
      for(let channel=0;channel<3;channel++) {
        if(x>=590 && x<786 && y>=480 && y<705) doorChanges+=Math.abs(a[i+channel]-b[i+channel])+Math.abs(b[i+channel]-d[i+channel]);
        else outside+=Math.abs(a[i+channel]-b[i+channel])+Math.abs(a[i+channel]-d[i+channel]);
      }
    }
    c.width=196;c.height=225;ctx.imageSmoothingQuality='high';ctx.drawImage(room,363,0,650,768,0,0,196,225);
    const expected=ctx.getImageData(0,0,196,225).data;ctx.clearRect(0,0,196,225);ctx.drawImage(open,590,480,196,225,0,0,196,225);
    const actual=ctx.getImageData(0,0,196,225).data;let error=0;
    for(let i=0;i<actual.length;i+=4) for(let k=0;k<3;k++) error+=Math.abs(actual[i+k]-expected[i+k]);
    return {outside,doorChanges,error:error/(196*225*3)};
  });
  expect(result.outside).toBe(0); expect(result.doorChanges).toBeGreaterThan(1000000); expect(result.error).toBeLessThan(8);
});

for (const viewport of [{width:1440,height:900},{width:390,height:844},{width:320,height:568},{width:844,height:390}]) {
  test(`the shared reading table stays in place with the seated pupils at ${viewport.width}x${viewport.height}`, async ({page}) => {
    await page.setViewportSize(viewport); await page.emulateMedia({reducedMotion:'reduce'});
    await seedClassroom(page,2); await page.goto('/#/lesson/3');
    const table=page.locator('.library-reading-table');
    await expect(table).toHaveCount(0); // The preceding scene is still in the classroom.
    const next=page.getByRole('button',{name:'التالي',exact:true});
    await next.click();
    await expect(table).toBeVisible();
    expect(await table.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(500);
    const initial=await table.boundingBox();
    for(let i=0;i<8;i++) await next.click();
    await expect(page.locator('[data-person="teacher"] img')).toHaveAttribute('src',/teacher-explain/);
    for (const id of ['maryam','sara','laila','friend']) await expect(page.locator(`[data-person="${id}"] img`)).toHaveAttribute('src',/seated/);
    const final=await table.boundingBox();
    expect(final).toEqual(initial);
    const art=(await page.locator('.library-art').boundingBox())!;
    const teacher=(await page.locator('[data-person="teacher"]').boundingBox())!;
    expect(final!.width / art.width).toBeGreaterThan(0.4);
    expect(final!.x).toBeGreaterThanOrEqual(art.x);
    expect(final!.x + final!.width).toBeLessThanOrEqual(teacher.x);
    expect(final!.y + final!.height).toBeLessThanOrEqual(art.y + art.height + 1);
  });
}

test('library furniture is present before the pupils sit, and the visitors approach the group', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'}); await seedClassroom(page,2); await page.goto('/#/lesson/3');
  const next=page.getByRole('button',{name:'التالي',exact:true});
  await next.click();
  await expect(page.locator('.library-people .library-empty-chair')).toHaveCount(4);
  await next.click();
  await expect(page.locator('.library-people .library-empty-chair')).toHaveCount(2);
  const table=await page.locator('.library-reading-table').boundingBox();
  for(let i=0;i<3;i++) await next.click();
  await expect(page.locator('.library-empty-chair')).toHaveCount(2);
  for (const id of ['laila','friend']) {
    await expect(page.locator(`[data-person="${id}"] img`)).toHaveCSS('transform','matrix(-1, 0, 0, 1, 0, 0)');
  }
  await expect(page.locator('.library-reading-table')).toBeVisible();
  expect(await page.locator('.library-reading-table').boundingBox()).toEqual(table);
  await next.click();
  await expect(page.locator('.library-empty-chair')).toHaveCount(0);
  await next.click();
  const distant=await page.locator('[data-person="teacher"] img').boundingBox();
  await next.click();
  const nearby=await page.locator('[data-person="teacher"] img').boundingBox();
  expect(distant!.width).toBeLessThan(nearby!.width);
  expect(distant!.y + distant!.height).toBeLessThan(nearby!.y + nearby!.height);
  const transparency=await page.evaluate(async () => {
    const image=new Image(); image.src='/lesson-three/empty-chair.webp'; await image.decode();
    const c=document.createElement('canvas');c.width=image.naturalWidth;c.height=image.naturalHeight;
    const ctx=c.getContext('2d')!;ctx.drawImage(image,0,0);
    return ctx.getImageData(Math.floor(c.width*.5),Math.floor(c.height*.3),1,1).data[3];
  });
  expect(transparency).toBe(0);
});
