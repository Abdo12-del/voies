import { test, expect } from '@playwright/test';

test('classroom names rotate to the next child after a correct answer', async ({page}) => {
  await page.goto('/');
  await page.getByRole('button',{name:/الألعاب التعليمية/}).click();
  await page.getByRole('button',{name:/صيّاد الكلمات/}).click();
  await page.getByRole('button',{name:'إضافة الأسماء'}).click();
  await page.locator('#hunter-classroom-names').fill('ليلى\nسامي');
  await page.getByRole('button',{name:'حفظ الأسماء'}).click();
  await expect(page.locator('.hunter-turn-bar strong')).toHaveText('ليلى');
  await page.locator('.hunter-options').getByRole('button',{name:/مسرور/}).click();
  await expect(page.locator('.hunter-turn-bar strong')).toHaveText('سامي');
});

test('the teacher-led game carries each discovered word into its sentence-rescue challenge', async ({page}) => {
  test.setTimeout(120000);
  await page.setViewportSize({width:390,height:844});
  await page.goto('/');
  await page.getByRole('button',{name:/الألعاب التعليمية/}).click();
  await expect(page.getByRole('heading',{name:'الألعاب التعليمية'})).toBeVisible();
  await page.getByRole('button',{name:/صيّاد الكلمات/}).click();
  await expect(page.getByRole('heading',{name:'صيّاد الكلمات'})).toBeVisible();

  const practice = [
    ['مسرور','كان سامي سعيدًا يوم نجاحه، وظل مسرورًا عندما عاد إلى البيت.'],
    ['تكلّم','تحدّث سامي مع المعلم عن قصته، ثم تكلّم أمام الصف.'],
    ['رائعة','رأيت قطة جميلة، وكانت رائعة جدًا.'],
    ['بعد ذلك','غسلت يدي، ثم جلست إلى المائدة، بعد ذلك بدأت آكل.'],
    ['فخور','أكمل سامي لوحته، وقال إنه فخور بما صنع.'],
    ['أركض','يلعب سامي في الملعب ويقول: «أنا أركض بسرعة نحو خط النهاية!»'],
    ['داخل','وضعت اللعبة داخل الصندوق، ثم أغلقت الغطاء.'],
  ];

  for (let group=0;group<practice.length;group++) {
    for (let question=0;question<10;question++) {
      await page.locator('.hunter-options button').first().click();
      await expect(page.locator('.hunter-feedback')).toBeVisible();
      await page.getByRole('button',{name:/التالي|اجمع الكلمات/}).click();
    }
    await expect(page.getByRole('heading',{name:'كلماتك سترافقك إلى الجملة'})).toBeVisible();
    const [word,finishedSentence]=practice[group];
    await expect(page.locator('.hunter-collected-words')).toContainText(word);
    await page.getByRole('button',{name:'لنستخدم كلماتنا في جملة'}).click();
    await expect(page.getByRole('heading',{name:'أنقذ الجملة من التكرار'})).toBeVisible();
    if(group===0) {
      await page.locator('.hunter-word-tray').getByRole('button',{name:'رائع',exact:true}).click();
      await page.getByRole('button',{name:'ضع الكلمة المختارة هنا'}).click();
      await expect(page.locator('.hunter-sentence-hint[role="status"]')).toContainText('اختر كلمة تصف شعور سامي');
      await expect(page.locator('.hunter-sentence-complete')).toHaveCount(0);
    }
    await page.locator('.hunter-word-tray').getByRole('button',{name:word,exact:true}).click();
    await page.getByRole('button',{name:'ضع الكلمة المختارة هنا'}).click();
    await expect(page.locator('.hunter-sentence-complete')).toHaveText(finishedSentence);
    await expect(page.locator('.hunter-stage-status.is-done')).toContainText('اكتشاف الكلمات مكتمل');
    await expect(page.locator('.hunter-stage-status.is-done')).toContainText('إنقاذ الجملة مكتمل');
    await page.getByRole('button',{name:/افتح المجموعة التالية|إنهاء الجولة/}).click();
  }

  await expect(page.getByRole('heading',{name:'أحسنت المشاركة!'})).toBeVisible();
  await expect(page.getByText(/اكتشفت كلمات جديدة، ثم استخدمتها/)).toBeVisible();
  await expect(page.getByText(/نقاط|النقاط/)).toHaveCount(0);
});
