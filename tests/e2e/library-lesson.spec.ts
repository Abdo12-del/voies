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
      if (scene.question) await expect(page.locator('.library-card')).toHaveCount(0);
      if (scene.topic && scene.topicQuestion===1) {
        await expect(page.locator('.library-topic-heading h2')).toHaveText(scene.topic);
        await expect(page.locator('.library-topic-heading span')).toHaveText(`٤ أسئلة`);
      } else await expect(page.locator('.library-topic-heading')).toHaveCount(0);
      await expect(page.locator('.library-thought-label')).toHaveCount(0);
      if (!scene.question) {
      await expect(page.locator('.library-dialogue')).toHaveText(scene.text);
      if (scene.prompt) await expect(page.locator('.library-prompt')).toHaveText(scene.prompt);
      else await expect(page.locator('.library-prompt')).toHaveCount(0);
      const layout = await page.evaluate(() => {
        const card=document.querySelector<HTMLElement>('.library-card')!, nav=document.querySelector('.library-nav')!, top=document.querySelector('.library-top')!;
        const c=card.getBoundingClientRect(),n=nav.getBoundingClientRect(),t=top.getBoundingClientRect();
        return {fits:c.top>=0 && c.bottom<=innerHeight && c.left>=0 && c.right<=innerWidth, clearNav:c.bottom<=n.top || c.top>=n.bottom || c.right<=n.left || c.left>=n.right, clearTop:c.top>=t.bottom || c.right<=t.left || c.left>=t.right, readable:card.scrollHeight<=card.clientHeight+1};
      });
      expect(layout.fits).toBe(true); expect(layout.clearNav).toBe(true); expect(layout.clearTop).toBe(true);
      expect(layout.readable).toBe(true);
      }
      const images=page.locator('.library-seating, .library-walker img, .library-standing-teacher img, .library-class-teacher');
      for (const image of await images.all()) await expect.poll(() => image.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
      await expect(page.locator('.library-stage input, .library-stage textarea')).toHaveCount(0);
      if (scene.question) {
        await expect(page.locator('.library-stage')).toHaveClass(/is-thought/);
        await expect(page.locator('.library-stage')).toHaveCSS('background-image','none');
        await expect(page.locator('.library-seating')).toHaveCount(0);
        const words=page.locator('.library-thought-words');
        await expect(page.locator('.library-thought-question')).toHaveText(scene.question);
        const bounds=await words.boundingBox();
        expect(bounds!.x).toBeGreaterThanOrEqual(0); expect(bounds!.x+bounds!.width).toBeLessThanOrEqual(viewport.width);
        expect(bounds!.y).toBeGreaterThanOrEqual(0); expect(bounds!.y+bounds!.height).toBeLessThanOrEqual(viewport.height);
        if (scene.question) {
          expect(bounds!.x + bounds!.width / 2).toBeCloseTo(viewport.width / 2, 0);
          const teacher = (await page.locator('.library-thought-teacher').boundingBox())!;
          const questionBounds = (await page.locator('.library-thought-question').boundingBox())!;
          expect(questionBounds.x >= teacher.x + teacher.width || questionBounds.x + questionBounds.width <= teacher.x || questionBounds.y >= teacher.y + teacher.height || questionBounds.y + questionBounds.height <= teacher.y).toBe(true);
        }
        const size=await page.locator('.library-thought-question').evaluate(el => parseFloat(getComputedStyle(el).fontSize));
        expect(size).toBeGreaterThanOrEqual(viewport.width <= 320 ? 21 : 24);
      } else await expect(page.locator('.library-stage')).not.toHaveClass(/is-thought/);
      if ([0,1,3,5,7,8,9,10,12,13,14,16,18,19,21,LIBRARY_STORY.length-1].includes(i) || ['نجتمع مجددًا','موضوع مختلف','في الحديقة','شعور جميل','نتحدث عن المكان','صباح في الحديقة'].includes(scene.title)) await page.screenshot({path:`artifacts/library-review/${viewport.width}-${i}.png`});
      if ((i===9 || i===10) && (viewport.width===1440 || viewport.width===390)) expect((await new AxeBuilder({page}).analyze()).violations).toEqual([]);
      if (i<LIBRARY_STORY.length-1) await next.click();
    }
    await expect(page.getByRole('button',{name:'إنهاء الحصة'})).toBeVisible();
  });
}

test('the library offers eight child-friendly topics with four ordered questions per topic across two meetings', async ({page}) => {
  const questions=LIBRARY_STORY.filter(scene=>scene.topic);
  expect(questions).toHaveLength(28);
  for(const part of [1,2] as const) {
    const scenes=questions.filter(scene=>scene.lessonPart===part);
    expect(scenes).toHaveLength(part===1 ? 12 : 16);
    for(let topic=1;topic<=(part===1 ? 3 : 4);topic++) {
      const group=scenes.filter(scene=>scene.topicNumber===topic);
      expect(group).toHaveLength(4);
      expect(group.map(scene=>scene.topicQuestion)).toEqual([1,2,3,4]);
      expect(new Set(group.map(scene=>scene.topic)).size).toBe(1);
    }
  }
  expect(questions.find(scene=>scene.topic==='وصف مدرستي')?.question).toBe('ما اسم مدرستك؟');
  const oldHobbyQuestions=LIBRARY_STORY.filter(scene=>['ما الهواية التي تحبينها؟','متى تحبين ممارستها؟','ماذا تفعلين عندما تمارسين هوايتك؟','لماذا تحبين هذه الهواية، أو كيف تشعرين؟'].includes(scene.question ?? ''));
  expect(oldHobbyQuestions).toHaveLength(4);
  expect(LIBRARY_STORY.findIndex(scene=>scene.topic==='صديقي ولعبتنا')).toBeGreaterThan(LIBRARY_STORY.findIndex(scene=>scene.title==='الأسئلة تساعدنا'));
  await page.setViewportSize({width:390,height:844});
  await seedClassroom(page,2); await page.goto('/#/lesson/3');
  const next=page.getByRole('button',{name:'التالي',exact:true});
  const first=LIBRARY_STORY.findIndex(scene=>scene.topic);
  for(let i=0;i<first;i++) await next.click();
  for(let i=0;i<8;i++) {
    const scene=LIBRARY_STORY[first+i];
    if(scene.topicQuestion===1) {
      await expect(page.locator('.library-topic-heading h2')).toHaveText(scene.topic!);
      await expect(page.locator('.library-topic-heading span')).toHaveText('٤ أسئلة');
    } else await expect(page.locator('.library-topic-heading')).toHaveCount(0);
    if(i<7) await next.click();
  }
});

test('story introduces seated pupils before the teacher and keeps him standing',async ({page}) => {
  await seedClassroom(page,2); await page.goto('/#/lesson/3');
  const next=page.getByRole('button',{name:'التالي',exact:true});
  await next.click();
  await expect(page.locator('[data-person="maryam"] img')).toHaveAttribute('src',/maryam-walking/);
  await expect(page.locator('[data-person="sara"] img')).toHaveAttribute('src',/sara-walking/);
  await expect(page.locator('[data-person="laila"]')).toHaveCount(0);
  await next.click();
  await expect(page.locator('.library-seating')).toHaveAttribute('data-seating','two-sara-speaking');
  await next.click(); await next.click(); await next.click();
  await expect(page.locator('[data-person="laila"] img')).toHaveAttribute('src',/laila-walking/);
  await expect(page.locator('[data-person="friend"] img')).toHaveAttribute('src',/friend-walking/);
  await next.click();
  await expect(page.locator('.library-seating')).toHaveAttribute('data-seating','group-concept');
  await next.click();
  await expect(page.locator('[data-person="teacher"] img')).toHaveAttribute('src',/teacher-walking/);
  await next.click(); await expect(page.locator('[data-person="teacher"] img')).toHaveAttribute('src',/teacher-near\/notice/);
  await expect(page.locator('.library-seating')).toHaveAttribute('data-seating','teacher-listening');
  await next.click(); await expect(page.locator('[data-person="teacher"] img')).toHaveAttribute('src',/teacher-near\/explain/);
  await expect(page.locator('.library-seating')).toHaveAttribute('data-seating','teacher-listening');
  for (let i=10;i<LIBRARY_STORY.length;i++) {
    await next.click();
    if (['together','arrival','seated','joining'].includes(LIBRARY_STORY[i].phase)) await expect(page.locator('[data-person="teacher"]')).toHaveCount(0);
    else await expect(page.locator('[data-person="teacher"] img')).not.toHaveAttribute('src',/seated/);
  }
});

test('the teacher presents the story without a child-facing answer form',async ({page}) => {
  await seedClassroom(page,2); await page.goto('/#/lesson/3');
  const firstTopic=LIBRARY_STORY.findIndex(scene => scene.topic);
  for(let i=0;i<firstTopic;i++) await page.getByRole('button',{name:'التالي',exact:true}).click();
  await expect(page.locator('.library-topic-heading h2')).toHaveText('صديقي ولعبتنا');
  await expect(page.locator('.library-topic-heading span')).toHaveText('٤ أسئلة');
  await expect(page.locator('.library-stage input, .library-stage textarea')).toHaveCount(0);
  await page.keyboard.press('End');
  await expect(page.getByRole('button',{name:'إنهاء الحصة'})).toBeVisible();
  await page.getByRole('button',{name:'إنهاء الحصة'}).click();
  await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow','3');
});

test('the next day brings the girls back to the library for questions about a new topic',async ({page}) => {
  await seedClassroom(page,2); await page.goto('/#/lesson/3');
  const next=page.getByRole('button',{name:'التالي',exact:true});
  const invitation=LIBRARY_STORY.findIndex(scene => scene.title === 'موعد جديد');
  for (let i=0;i<invitation;i++) await next.click();
  await expect(page.locator('.library-dialogue')).toContainText('غدًا في الوقت نفسه');
  await next.click(); await expect(page.getByRole('heading',{name:'إلى الغد'})).toBeFocused();
  await next.click(); await expect(page.getByRole('heading',{name:'في اليوم التالي'})).toBeFocused();
  await expect(page.locator('.library-seating')).toHaveAttribute('data-seating','empty');
  await expect(page.locator('[data-person="maryam"] img')).toHaveAttribute('src',/maryam-walking/);
  await next.click(); await expect(page.getByRole('heading',{name:'نعود إلى الطاولة'})).toBeFocused();
  await expect(page.locator('.library-seating')).toHaveAttribute('data-seating','second-two');
  await next.click(); await expect(page.getByRole('heading',{name:'تصل الصديقتان'})).toBeFocused();
  await expect(page.locator('[data-person="laila"] img')).toHaveAttribute('src',/laila-walking/);
  await next.click(); await expect(page.getByRole('heading',{name:'نجتمع مجددًا'})).toBeFocused();
  await expect(page.locator('.library-seating')).toHaveAttribute('data-seating','second-welcome');
  await next.click(); await expect(page.getByRole('heading',{name:'موضوعات جديدة'})).toBeFocused();
  await expect(page.locator('[data-person="teacher"] img')).toHaveAttribute('src',/second-welcome/);
  const dayTwo=LIBRARY_STORY.findIndex(scene => scene.lessonPart===2 && scene.topic);
  for (let i=dayTwo;i<dayTwo+16;i++) {
    const scene=LIBRARY_STORY[i];
    await next.click();
    await expect(page.locator('.library-thought-question')).toHaveText(scene.question!);
    if(scene.topicQuestion===1) {
      await expect(page.locator('.library-topic-heading h2')).toHaveText(scene.topic!);
      await expect(page.locator('.library-topic-heading span')).toHaveText('٤ أسئلة');
    } else await expect(page.locator('.library-topic-heading')).toHaveCount(0);
    await expect(page.locator('.library-thought-teacher img')).toHaveAttribute('src',/second-explain/);
    await expect(page.locator('.library-card')).toHaveCount(0);
    await expect(page.locator('.library-stage input, .library-stage textarea')).toHaveCount(0);
  }
  await next.click(); await expect(page.getByRole('heading',{name:'كل طفل له حكايته'})).toBeFocused();
  await next.click(); await expect(page.getByRole('heading',{name:'لقاء جديد في المكتبة'})).toBeFocused();
});

test('review does not advance progress',async ({page}) => {
  await seedClassroom(page,3); await page.goto('/#/lesson/3?mode=review'); await page.keyboard.press('End');
  await expect(page.getByText('هذه مراجعة ولا تغيّر تقدّم الرحلة.')).toBeVisible();
  await expect(page.getByRole('button',{name:'إنهاء الحصة'})).toHaveCount(0);
  await page.locator('.library-card').getByRole('button',{name:'العودة إلى رحلتي'}).click();
  await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow','3');
});


test('seating artwork keeps the same canvas and transparent chair gaps',async ({page}) => {
  await seedClassroom(page,2); await page.goto('/#/lesson/3');
  const result=await page.evaluate(async () => Promise.all(['empty','two','two-sara-speaking','group-concept','maryam-writing','writing','teacher-listening','teacher-maryam-writing','second-two','second-welcome','second-sara','second-friend','second-laila','third-book','third-sara','third-friend','third-laila'].map(async name => {
    const image=new Image(); image.src=`/lesson-three/seating/${name}.webp`; await image.decode();
    const canvas=document.createElement('canvas');canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;
    const ctx=canvas.getContext('2d')!;ctx.drawImage(image,0,0);
    return {width:image.naturalWidth,height:image.naturalHeight,corner:ctx.getImageData(0,0,1,1).data[3],chairGap:ctx.getImageData(320,585,1,1).data[3]};
  })));
  for (const asset of result) expect(asset).toEqual({width:1376,height:768,corner:0,chairGap:0});
});

test('second-day poses preserve the table, chair legs and seated footing',async ({page}) => {
  await page.goto('/#/map');
  const errors=await page.evaluate(async () => {
    const pairs=[['two-sara-speaking','second-two'],['group-concept','second-welcome'],['teacher-listening','second-sara'],['teacher-listening','second-laila'],['teacher-listening','second-friend']];
    const pixels=async (name:string) => {
      const image=new Image(); image.src=`/lesson-three/seating/${name}.webp`; await image.decode();
      const canvas=document.createElement('canvas'); canvas.width=image.naturalWidth; canvas.height=image.naturalHeight;
      const ctx=canvas.getContext('2d')!; ctx.drawImage(image,0,0);
      return ctx.getImageData(0,470,1376,298).data;
    };
    return Promise.all(pairs.map(async ([before,after]) => {
      const a=await pixels(before),b=await pixels(after); let difference=0;
      for(let i=0;i<a.length;i++) difference+=Math.abs(a[i]-b[i]);
      return difference/a.length;
    }));
  });
  for (const error of errors) expect(error).toBeLessThan(3);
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
  test(`the library seating artwork remains stable in the opening scenes at ${viewport.width}x${viewport.height}`, async ({page}) => {
    await page.setViewportSize(viewport); await page.emulateMedia({reducedMotion:'reduce'});
    await seedClassroom(page,2); await page.goto('/#/lesson/3');
    const seating=page.locator('.library-seating');
    const next=page.getByRole('button',{name:'التالي',exact:true});
    await next.click(); await expect(seating).toHaveAttribute('data-seating','empty');
    await next.click(); await expect(seating).toHaveAttribute('data-seating','two-sara-speaking');
    const initial=await seating.boundingBox();
    await next.click(); await expect(seating).toHaveAttribute('data-seating','two');
    expect(await seating.boundingBox()).toEqual(initial);
    await expect(page.locator('.library-stage input, .library-stage textarea')).toHaveCount(0);
  });
}

test('third library meeting teaches words in context and in new situations',async ({page}) => {
  const start=LIBRARY_STORY.findIndex(s=>s.title==='لقاء جديد في المكتبة');
  expect(start).toBeGreaterThan(0);
  const scenes=LIBRARY_STORY.slice(start);
  expect(scenes.map(s=>s.title)).toEqual(expect.arrayContaining(['صباح في الحديقة','نفهم كلمة هادئة','شعور الاطمئنان','كلمة تدل على الوقت','قصتي بكلماتي']));
  expect(scenes.filter(s=>s.finale)).toHaveLength(1);
  await page.setViewportSize({width:390,height:844});
  await seedClassroom(page,2); await page.goto('/#/lesson/3');
  const next=page.getByRole('button',{name:'التالي',exact:true});
  for (let i=0;i<start;i++) await next.click();
  const original=await page.locator('.library-seating').boundingBox();
  for (const scene of scenes) {
    await expect(page.getByRole('heading',{name:scene.title})).toBeFocused();
    if (!scene.question) {
      expect(await page.locator('.library-seating').boundingBox()).toEqual(original);
      if (scene.seating) await expect(page.locator('.library-seating')).toHaveAttribute('data-seating',scene.seating);
      if (scene.teacher==='third-reading') {
        await expect(page.locator('.library-standing-teacher img')).toHaveAttribute('src',/third-reading\.webp/);
        await expect(page.locator('.library-seating')).toHaveAttribute('data-seating','third-book');
      }
      if (scene.title==='صباح في الحديقة') {
        await page.screenshot({path:'artifacts/library-third-meeting/reading-mobile.png'});
        expect((await new AxeBuilder({page}).analyze()).violations).toEqual([]);
        await page.waitForTimeout(1000);
        await expect(page.getByRole('heading',{name:scene.title})).toBeFocused();
      }
    }
    if (!scene.finale) await next.click();
  }
  await expect(page.getByRole('button',{name:'إنهاء الحصة'})).toBeVisible();
  await page.getByRole('button',{name:'السابق',exact:true}).click();
  await expect(page.getByRole('heading',{name:'كلمات تبقى معنا'})).toBeFocused();
});

test('third meeting keeps the same tabletop book and chair positions in each pose',async ({page}) => {
  await page.goto('/#/map');
  const result=await page.evaluate(async () => {
    const get=async (name:string) => {const img=new Image(); img.src=`/lesson-three/seating/${name}.webp`;await img.decode();const canvas=document.createElement('canvas');canvas.width=1376;canvas.height=768;const ctx=canvas.getContext('2d')!;ctx.drawImage(img,0,0);return ctx.getImageData(0,0,1376,768).data;};
    const names=['third-book','third-sara','third-friend','third-laila'];
    const originals=['teacher-listening','second-sara','second-friend','second-laila'];
    const variants=await Promise.all(names.map(get));const bases=await Promise.all(originals.map(get));
    let bookDifference=0,chairDifference=0;
    for(let k=0;k<names.length;k++) {
      for(let y=385;y<420;y++) for(let x=610;x<785;x++) for(let c=0;c<4;c++) bookDifference+=Math.abs(variants[k][(y*1376+x)*4+c]-variants[0][(y*1376+x)*4+c]);
      for(let y=470;y<768;y++) for(let x=0;x<1376;x++) for(let c=0;c<4;c++) chairDifference+=Math.abs(variants[k][(y*1376+x)*4+c]-bases[k][(y*1376+x)*4+c]);
    }
    return {bookDifference,chairDifference};
  });
  expect(result).toEqual({bookDifference:0,chairDifference:0});
});
