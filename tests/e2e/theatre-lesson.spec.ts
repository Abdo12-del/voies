import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { seedClassroom } from './classroom-fixture';
import { THEATRE_CURRICULUM_SESSIONS, THEATRE_STORY } from '../../src/data/theatreStory';
import { audienceAsset } from '../../src/components/TheatreLesson';

for (const viewport of [{width:1440,height:900},{width:820,height:1180},{width:390,height:844},{width:320,height:568},{width:844,height:390}]) {
  test(`the teacher can present every theatre scene at ${viewport.width}x${viewport.height}`,async ({page})=>{
    test.setTimeout(150000);
    await page.setViewportSize(viewport); await seedClassroom(page,3); await page.goto('/#/lesson/4');
    for(const [i,scene] of THEATRE_STORY.entries()) {
      await expect(page.getByRole('heading',{name:scene.title})).toBeFocused();
      await expect(page.locator('.theatre-dialogue')).toHaveText(scene.text);
      if (scene.session) await expect(page.locator('.theatre-eyebrow')).toContainText(THEATRE_CURRICULUM_SESSIONS[scene.session].label);
      if (scene.phase) await expect(page.locator('.theatre-eyebrow')).toContainText(scene.phase);
      if (scene.example) await expect(page.locator('.theatre-example')).toHaveText(scene.example);
      else await expect(page.locator('.theatre-example')).toHaveCount(0);
      if (scene.prompt) await expect(page.locator('.theatre-prompt')).toHaveText(scene.prompt);
      await expect(page.locator('.theatre-stage input, .theatre-stage textarea')).toHaveCount(0);
      for(const img of await page.locator('.theatre-stage img').all()) await expect.poll(()=>img.evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
      if (scene.setting==='performance') {
        const illustration=page.locator('.theatre-performance');
        const cast={maryam:'maryam-confident','maryam-speaking':'maryam-asking',sara:'sara-standing',laila:'laila-example',friend:'friend-standing'} as const;
        await expect(illustration).toHaveCSS('background-image', /performance-stage\.webp/);
        await expect(illustration.locator('img')).toHaveAttribute('src', new RegExp(`/lesson-six/cast/${cast[scene.performer ?? 'maryam']}\\.webp`));
        expect(await page.evaluate(async path=>{const image=new Image();image.src=path;try {await image.decode();return image.naturalWidth>0;} catch {return false;}}, '/lesson-four/performance-stage.webp')).toBe(true);
      }
      if (scene.setting==='paper') {
        const paper=page.getByRole('region',{name:`نص قراءة ${scene.speaker}`});
        await expect(paper.locator('.performance-paper-line')).toHaveText(scene.paperLines!);
        const layout=await page.evaluate(()=>{const p=document.querySelector('.performance-paper')!.getBoundingClientRect(), c=document.querySelector('.theatre-card')!.getBoundingClientRect(), n=document.querySelector('.theatre-nav')!.getBoundingClientRect(), t=document.querySelector('.library-top')!.getBoundingClientRect();const clear=(a:DOMRect,b:DOMRect)=>a.right<=b.left||a.left>=b.right||a.bottom<=b.top||a.top>=b.bottom;return p.left>=0&&p.right<=innerWidth&&p.top>=0&&p.bottom<=innerHeight&&clear(p,c)&&clear(p,n)&&clear(p,t);});
        expect(layout).toBe(true);
        expect(await paper.evaluate(el=>el.scrollHeight<=el.clientHeight)).toBe(true);
      }
      if (scene.setting==='voice') {
        await expect(page.locator('.voice-closeup-portrait')).toHaveAttribute('src', `/lesson-four/hadi-close-${scene.voicePose}.webp`);
        await expect(page.locator('.voice-diagram-step.is-current')).toHaveCount(1);
        const closeup=await page.locator('.voice-closeup').boundingBox(), card=await page.locator('.theatre-card').boundingBox();
        expect(closeup && card && (closeup.x+closeup.width<=card.x || closeup.x>=card.x+card.width || closeup.y+closeup.height<=card.y || closeup.y>=card.y+card.height)).toBeTruthy();
      }
      if (scene.setting==='auditorium' || scene.setting==='stage') {
        const file=audienceAsset(scene.audience);
        const illustration=page.locator('.theatre-illustration');
        await expect(illustration).toHaveCSS('background-image', new RegExp(`${file}\\.webp`));
        await expect(illustration.locator('img')).toHaveCount(scene.setting==='stage' ? 6 : 4);
        expect(await page.evaluate(async path => {const image=new Image();image.src=path;try {await image.decode();return image.naturalWidth>0;} catch {return false;}}, `/lesson-four/${file}.webp`)).toBe(true);
        // The girls' heads and shoulders remain on screen and clear of the dialogue card.
        const visible=await page.evaluate(()=>{const image=document.querySelector('.theatre-illustration')!.getBoundingClientRect(),card=document.querySelector('.theatre-card')!.getBoundingClientRect();const girls={left:image.left+image.width*.04,right:image.left+image.width*.39,top:image.top+image.height*.59,bottom:image.top+image.height*.85};return girls.left>=0 && girls.right<=innerWidth && girls.top>=0 && girls.bottom<=innerHeight && (girls.right<=card.left || girls.left>=card.right || girls.bottom<=card.top || girls.top>=card.bottom);});
        expect(visible).toBe(true);
      }
      const layout=await page.evaluate(()=>{const c=document.querySelector('.theatre-card')!.getBoundingClientRect(),n=document.querySelector('.theatre-nav')!.getBoundingClientRect(),t=document.querySelector('.library-top')!.getBoundingClientRect();return {fits:c.left>=0&&c.right<=innerWidth&&c.top>=0&&c.bottom<=innerHeight, clearNav:c.bottom<=n.top||c.right<=n.left||c.left>=n.right,clearTop:c.top>=t.bottom||c.right<=t.left||c.left>=t.right};});
      expect(layout.fits).toBe(true);expect(layout.clearNav).toBe(true);expect(layout.clearTop).toBe(true);
      if ([2,4,5,6,7,8,10,17,44,50,55,63].includes(i) && [1440,390].includes(viewport.width)) await page.screenshot({path:`artifacts/theatre-review/${viewport.width}-${i}.png`});
      if(i===7 && [1440,390].includes(viewport.width)) expect((await new AxeBuilder({page}).analyze()).violations).toEqual([]);
      if(i<THEATRE_STORY.length-1) await page.getByRole('button',{name:'التالي',exact:true}).click();
    }
    await page.getByRole('button',{name:'إنهاء الحصة'}).click();
    await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow','4');
  });
}

test('the close-up explains air, vocal folds and speech before returning to abdominal breathing on stage', async ({page})=>{
  const closeups=THEATRE_STORY.filter(scene=>scene.setting==='voice');
  expect(closeups.map(scene=>scene.voicePart)).toEqual(['air','folds','folds','mouth']);
  expect(new Set(closeups.map(scene=>scene.voicePose)).size).toBe(2);
  expect(closeups.every(scene=>scene.prompt && scene.speaker==='هادي، الممثل' && scene.session===11)).toBe(true);
  const firstVoice=THEATRE_STORY.findIndex(scene=>scene.setting==='voice');
  await seedClassroom(page,3); await page.goto('/#/lesson/4');
  for(let i=0;i<firstVoice;i++) await page.getByRole('button',{name:'التالي',exact:true}).click();
  for (const [title,part] of [['من أين يبدأ صوتي؟','الهواء من الرئتين'],['الحنجرة والصوت','الأوتار الصوتية في الحنجرة'],['هل نشعر بالاهتزاز؟','الأوتار الصوتية في الحنجرة'],['من الصوت إلى الكلمات','الفم واللسان والشفتان']] as const) {
    await expect(page.getByRole('heading',{name:title})).toBeFocused();
    await expect(page.locator('.voice-diagram-step.is-current')).toHaveText(part);
    await page.getByRole('button',{name:'التالي',exact:true}).click();
  }
  await expect(page.getByRole('heading',{name:'نَفَسٌ هادئٌ ومريح'})).toBeFocused();
  await expect(page.locator('.voice-closeup')).toHaveCount(0);
  await expect(page.locator('.theatre-illustration')).toHaveCSS('background-image', /stage-empty\.webp/);
  await expect(page.locator('.theatre-actor, .theatre-coach')).toHaveCount(2);
});

test('station 4 covers expressive reading (sessions 9–10) and vocal delivery (sessions 11–12) in sequence', ()=>{
  const sessionBlocks = THEATRE_STORY.reduce<number[]>((acc, scene) => {
    if (scene.session && acc[acc.length - 1] !== scene.session) acc.push(scene.session);
    return acc;
  }, []);
  expect(sessionBlocks).toEqual([9, 10, 11, 12]);
  expect(THEATRE_STORY.filter(scene => scene.finale)).toHaveLength(1);
  expect(THEATRE_STORY[THEATRE_STORY.length - 1].finale).toBe(true);
  for (const [session, titles] of [
    [9, ['نفهم النص أولًا', 'أين نقف؟', 'متى نصل ومتى نقف؟', 'سارة تقرأ مع الفاصلة والنقطة']],
    [10, ['كيف تتلوّن نغمة صوتي؟', 'كيف أُظهر الكلمة المهمّة؟', 'الراوي وشخصيات القصة', 'ورقة مريم: الرسم']],
    [11, ['نَفَسٌ هادئٌ ومريح', 'صوتٌ مريحٌ بلا صراخ', 'قوّة صوتي على قدر المسافة', 'أتحكّم في سرعتي']],
    [12, ['صوتٌ كالآلة أم صوتٌ حيّ؟', 'الصمت والوقفة للتعبير', 'صوتي يناسب الموقف', 'مريم تتحدث بلا ورقة', 'أقدّم موضوعي']],
  ] as const) {
    for (const title of titles) {
      expect(THEATRE_STORY.some(scene => scene.session === session && scene.title === title)).toBe(true);
    }
  }
  for (const actor of ['actor-reading', 'actor-project', 'actor-monotone'] as const) expect(THEATRE_STORY.some(s => s.actor === actor)).toBe(true);
  for (const coach of ['coach-pause', 'coach-breathing'] as const) expect(THEATRE_STORY.some(s => s.coach === coach)).toBe(true);
  for (const aud of ['audience-laila-response', 'audience-friend-response'] as const) expect(THEATRE_STORY.some(s => s.audience === aud)).toBe(true);
  expect(THEATRE_STORY.some(s => s.performer === 'maryam-speaking')).toBe(true);
});

test('the lesson builds from listening to supported practice and personal speaking', async ({page})=>{
  const stages=THEATRE_STORY.filter(scene=>scene.setting==='stage');
  expect([...new Set(stages.map(scene=>scene.phase))]).toEqual(['نلاحظ','نفهم','نتدرّب','نمثّل','نطبّق','نراجع']);
  expect(stages.every(scene=>scene.prompt && scene.actor && scene.coach && scene.audience)).toBe(true);
  for (const title of ['صوتٌ مريحٌ بلا صراخ','أسئلة مختلفة','أين نقف؟','موقف في الحديقة','موقف في المكتبة','أختار موضوعي','ماذا تعلّمنا؟']) expect(stages.some(scene=>scene.title===title)).toBe(true);
  await page.setViewportSize({width:320,height:568});
  await seedClassroom(page,3); await page.goto('/#/lesson/4');
  for(let i=0;i<10;i++) await page.getByRole('button',{name:'التالي',exact:true}).click();
  const card=page.locator('.theatre-card');
  await card.evaluate(el=>{el.scrollTop=el.scrollHeight;});
  await page.getByRole('button',{name:'التالي',exact:true}).click();
  await expect.poll(()=>card.evaluate(el=>el.scrollTop)).toBe(0);
});

test('review does not change progress and keyboard navigation works',async ({page})=>{
  await seedClassroom(page,4); await page.goto('/#/lesson/4?mode=review');
  await expect(page.getByText('وضع المراجعة')).toBeVisible();
  await page.keyboard.press('ArrowLeft'); await expect(page.getByRole('heading',{name:'نقرأ ونستمع'})).toBeFocused();
  await page.keyboard.press('End'); await expect(page.getByRole('heading',{name:'صوتي يعبّر'})).toBeFocused();
  await expect(page.getByRole('button',{name:'إنهاء الحصة'})).toHaveCount(0);
  await page.locator('.theatre-finish').click();
  await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow','4');
});

test('the girls approach the same theatre, enter the foyer, then sit before the actors arrive', async ({page})=>{
  await seedClassroom(page,3); await page.goto('/#/lesson/4');
  for(let i=0;i<4;i++) await page.getByRole('button',{name:'التالي',exact:true}).click();
  for(const [title,setting] of [['زيارة المسرح','outside'],['عند المدخل','doorway'],['في بهو المسرح','foyer']] as const) {
    await expect(page.getByRole('heading',{name:title})).toBeFocused();
    const scene = page.locator(`.theatre-entry-scene.is-${setting}`);
    const file = setting === 'outside' ? 'exterior' : setting;
    await expect(scene).toHaveCSS('background-image', new RegExp(`scene-${file}\\.webp`));
    await expect(scene.locator('img')).toHaveCount(0);
    await expect(page.locator('.theatre-actor, .theatre-coach')).toHaveCount(0);
    await page.getByRole('button',{name:'التالي',exact:true}).click();
  }
  await expect(page.getByRole('heading',{name:'ندخل القاعة'})).toBeFocused();
  await expect(page.locator('.theatre-illustration')).toHaveCSS('background-image', /stage-empty\.webp/);
  const before=await page.locator('.theatre-illustration').boundingBox();
  await expect(page.locator('.theatre-actor, .theatre-coach')).toHaveCount(0);
  await page.getByRole('button',{name:'التالي',exact:true}).click();
  await expect(page.getByRole('heading',{name:'صوت له ألوان'})).toBeFocused();
  await expect(page.locator('.theatre-illustration')).toHaveCSS('background-image', /stage-empty\.webp/);
  expect(await page.locator('.theatre-illustration').boundingBox()).toEqual(before);
  await expect(page.locator('.theatre-actor, .theatre-coach')).toHaveCount(2);
  await page.getByRole('button',{name:'السابق',exact:true}).click();
  await expect(page.getByRole('heading',{name:'ندخل القاعة'})).toBeFocused();
});

for (const viewport of [{width:1440,height:900},{width:390,height:844}]) {
  test(`the girls walk from the library to the theatre automatically at ${viewport.width}x${viewport.height}`, async ({page}) => {
    test.setTimeout(90000);
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.setViewportSize(viewport);
    await seedClassroom(page,3); await page.goto('/#/lesson/4');
    for(let i=0;i<4;i++) await page.getByRole('button',{name:'التالي',exact:true}).click();
    await expect(page.getByRole('main',{name:'الطريق من المكتبة إلى المسرح'})).toBeVisible();
    await expect(page.locator('.theatre-journey-frame.is-route-0 .theatre-library-group')).toBeVisible();
    await expect(page.getByRole('button',{name:'تخطّي الانتقال'})).toBeFocused();
    for (const [frame,file] of [[7,'library-inside'],[8,'library-threshold'],[1,'library-exit'],[2,'garden'],[3,'exterior']] as const) {
      const image=page.locator(`.theatre-journey-frame.is-route-${frame}`);
      await expect(image).toBeVisible();
      await expect(image).toHaveCSS('background-image', 'none');
      const background=await image.evaluate(el=>getComputedStyle(el,'::before').backgroundImage);
      expect(background).toContain(`scene-${file}.webp`);
      await expect(image.locator('img')).toHaveCount(0);
    }
    await expect(page.getByRole('heading',{name:'زيارة المسرح'})).toBeFocused();
    for (const [title,frame] of [['عند المدخل',4],['في بهو المسرح',5],['ندخل القاعة',6]] as const) {
      await page.getByRole('button',{name:'التالي',exact:true}).click();
      await expect(page.getByRole('main',{name:'الانتقال داخل المسرح'})).toBeVisible();
      const journeyFrame=page.locator(`.theatre-journey-frame.is-route-${frame}`);
      await expect(journeyFrame).toBeVisible();
      if (frame===6) expect(await journeyFrame.evaluate(el=>getComputedStyle(el,'::before').backgroundImage)).toContain('stage-audience.webp');
      await expect(page.getByRole('heading',{name:title})).toBeFocused();
    }
    await page.getByRole('button',{name:'السابق',exact:true}).click();
    await expect(page.getByRole('heading',{name:'في بهو المسرح'})).toBeFocused();
  });
}

test('journey can be skipped, including if a picture fails to load', async ({page}) => {
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.route('**/lesson-four/scene-garden.webp',route=>route.abort());
  await seedClassroom(page,3); await page.goto('/#/lesson/4');
  for(let i=0;i<4;i++) await page.getByRole('button',{name:'التالي',exact:true}).click();
  await expect(page.getByRole('status')).toContainText('تعذّر تحميل الانتقال');
  await page.getByRole('button',{name:'تخطّي الانتقال'}).click();
  await expect(page.getByRole('heading',{name:'زيارة المسرح'})).toBeFocused();
});

test('reduced motion goes directly to the theatre without the animated journey', async ({page}) => {
  await seedClassroom(page,3); await page.goto('/#/lesson/4');
  for(let i=0;i<4;i++) await page.getByRole('button',{name:'التالي',exact:true}).click();
  await expect(page.getByRole('heading',{name:'زيارة المسرح'})).toBeFocused();
  await expect(page.locator('.theatre-journey')).toHaveCount(0);
});

test('skipping a playing journey continues once and does not interrupt the lesson later', async ({page}) => {
  await page.emulateMedia({reducedMotion:'no-preference'});
  await seedClassroom(page,3); await page.goto('/#/lesson/4');
  for(let i=0;i<4;i++) await page.getByRole('button',{name:'التالي',exact:true}).click();
  await expect(page.locator('.theatre-journey-frame.is-route-0')).toBeVisible();
  await page.getByRole('button',{name:'تخطّي الانتقال'}).click();
  await expect(page.getByRole('heading',{name:'زيارة المسرح'})).toBeFocused();
  await page.getByRole('button',{name:'التالي',exact:true}).click();
  await expect(page.getByRole('heading',{name:'عند المدخل'})).toBeFocused();
  await page.waitForTimeout(18500);
  await expect(page.getByRole('heading',{name:'عند المدخل'})).toBeFocused();
});

test('each girl receives a sheet and children can read and practise at their own pace', async ({page}) => {
  const first=THEATRE_STORY.findIndex(scene=>scene.title==='دور مريم على المسرح');
  const sequence=THEATRE_STORY.slice(first,first+8);
  expect(sequence.map(s=>[s.setting,s.performer])).toEqual([
    ['performance','maryam'],['paper','maryam'],['performance','sara'],['paper','sara'],
    ['performance','laila'],['paper','laila'],['performance','friend'],['paper','friend'],
  ]);
  expect(sequence.filter(s=>s.setting==='paper').every(s=>s.paperLines?.length===3 && s.prompt)).toBe(true);
  await page.setViewportSize({width:390,height:844});
  await seedClassroom(page,3); await page.goto('/#/lesson/4');
  for(let i=0;i<first;i++) await page.getByRole('button',{name:'التالي',exact:true}).click();
  await page.screenshot({path:'artifacts/theatre-review/performance-mobile.png'});
  await page.getByRole('button',{name:'التالي',exact:true}).click();
  const heading=page.getByRole('heading',{name:'ورقة مريم: الرسم'});
  await expect(heading).toBeFocused();
  await page.screenshot({path:'artifacts/theatre-review/paper-mobile.png'});
  expect((await new AxeBuilder({page}).analyze()).violations).toEqual([]);
  await page.waitForTimeout(1200);
  await expect(heading).toBeFocused();
  await page.getByRole('button',{name:'السابق',exact:true}).click();
  await expect(page.getByRole('heading',{name:'دور مريم على المسرح'})).toBeFocused();
  await page.getByRole('button',{name:'التالي',exact:true}).click();
  await expect(heading).toBeFocused();
});
