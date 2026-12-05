export type BodyLanguageSessionId = "lesson13" | "lesson14";

export type PlazaAudiencePose =
  | "plaza-audience"
  | "plaza-maryam-response"
  | "plaza-sara-response"
  | "plaza-laila-response"
  | "plaza-friend-response";

export type BenchFrontPose =
  | "bench-puzzled"
  | "bench-guessing"
  | "bench-aha"
  | "bench-listening";

export type YasminPose =
  | "yasmin-welcome"
  | "yasmin-silent-shh"
  | "yasmin-silent-bravo"
  | "yasmin-slouch"
  | "yasmin-mime-flower"
  | "yasmin-counting"
  | "yasmin-gaze";

export type YassinPose =
  | "yassin-welcome"
  | "yassin-point-eyes"
  | "yassin-mime-zone"
  | "yassin-slouch"
  | "yassin-mime-wall"
  | "yassin-size-gesture"
  | "yassin-calm-rest";

export interface BodyLanguageScene {
  id: string;
  setting:
    | "plaza-quiet"
    | "plaza-mime"
    | "bench-front"
    | "guide"
    | "maryam-practice";
  session?: BodyLanguageSessionId;
  phase?: string;
  audience?: PlazaAudiencePose;
  bench?: BenchFrontPose;
  yasmin?: YasminPose;
  yassin?: YassinPose;
  guideTopic?: "posture" | "gestures";
  title: string;
  speaker: string;
  text: string;
  /** Silent cue or spoken sentence modeled in the scene. */
  example?: string;
  /** Live classroom activity led by the teacher. */
  prompt?: string;
  finale?: boolean;
}

export const BODY_LANGUAGE_SESSIONS: Record<
  BodyLanguageSessionId,
  { number: number; label: string; focus: string }
> = {
  lesson13: {
    number: 13,
    label: "لغة الجسد (١): الوقفة والعينان والوجه",
    focus: "نتعلّم من التوأمين الصامتين كيف نقف بثبات، وننظر بلطف، ونعبّر بوجهنا ونحن نتحدّث أو نستمع",
  },
  lesson14: {
    number: 14,
    label: "لغة الجسد (٢): حركة اليدين وصدق الكلام",
    focus: "نتعلّم أين نضع يدينا ونحن نتكلّم، وكيف تساعدنا حركاتنا الهادئة على توضيح كلامنا",
  },
};

export const BODY_LANGUAGE_STORY: BodyLanguageScene[] = [
  // ───────── الجزء الأول: الحيرة أمام التوأمين الصامتين واكتشاف لغة الجسد بلا كلام ─────────
  {
    id: "plaza-arrival",
    setting: "plaza-quiet",
    session: "lesson13",
    phase: "مدخل الساحة",
    audience: "plaza-audience",
    title: "في ساحة النافورة",
    speaker: "الراوي",
    text: "خرجت مريم وسارة وليلى وصديقتهن من المسرح وجلسن على المقعد الخشبي في ساحة النافورة المشمسة، حيث كُتب على لوحةٍ خشبيّةٍ قرب النافورة: «عرض التمثيل الصامت — التوأمان ياسمين وياسين».",
  },
  {
    id: "twins-silent-greeting",
    setting: "plaza-mime",
    session: "lesson13",
    phase: "تحيّةٌ صامتة",
    audience: "plaza-audience",
    yasmin: "yasmin-welcome",
    yassin: "yassin-welcome",
    title: "تحيّةٌ بلا حرفٍ واحد!",
    speaker: "التوأمان (تمثيل صامت)",
    text: "تقدّم التوأمان ياسمين وياسين إلى وسط الساحة بوقفةٍ هادئةٍ ومرتّبة، فلوّحا بتحيّةٍ لطيفةٍ وفتحا كفّيهما للفتيات بابتسامةٍ دافئة... لكنّهما لم ينطقا بكلمةٍ واحدة، حتّى عندما هتفت مريم: «أهلًا بكما! ماذا ستعلّماننا اليوم؟»",
  },
  {
    id: "girls-puzzled-on-bench",
    setting: "bench-front",
    session: "lesson13",
    phase: "حيرة الفتيات",
    bench: "bench-puzzled",
    title: "كيف سنتعلّم وهما صامتان؟!",
    speaker: "الفتيات على المقعد",
    text: "نظرت الفتيات الأربع بعضهنّ إلى بعضٍ في دهشةٍ وحيرة؛ ففتحت صديقتهنّ كفّيها متسائلةً، ووضعت ليلى يدها على ذقنها تفكّر، وقالت مريم لسارة في تعجّب: «إنّهما لا يتكلّمان أبدًا! كيف سنتعلّم منهما شيئًا وهما صامتان؟!»",
    prompt: "يسأل المعلم الأطفال: «انظروا إلى حيرة الفتيات على المقعد! برأيكم، هل يستطيع التوأمان أن يشرحا لهنّ درسًا كاملًا من غير أن ينطقا بكلمةٍ واحدة؟ وكيف؟»",
  },
  {
    id: "twins-try-to-explain-silently",
    setting: "plaza-mime",
    session: "lesson13",
    phase: "شرحٌ بالإشارة",
    audience: "plaza-audience",
    yasmin: "yasmin-silent-shh",
    yassin: "yassin-point-eyes",
    title: "لا كلام... راقبن بعيونكنّ!",
    speaker: "التوأمان (دون نطق)",
    text: "لاحظ التوأمان حيرة الفتيات، فلم ينطقا بكلمة، بل وضعت ياسمين إصبعها بلطفٍ على شفتيها المبتسمتين إشارةً إلى الصمت، وأشار ياسين بإصبعه إلى عينه ثمّ فتح كفّه نحوهنّ بحماسٍ كأنّه يقول: «لا نحتاج إلى الكلام... انظرن بعيونكنّ وسنشرح لكنّ بحركاتنا!»",
    example: "إشارة التوأمين: إصبع ياسمين على الشفتين (من غير كلام) + إشارة ياسين إلى عينه وكفّه المفتوحة (شاهدن وستفهمن!).",
  },
  {
    id: "bench-leaning-guessing",
    setting: "bench-front",
    session: "lesson13",
    phase: "محاولة الفهم",
    bench: "bench-guessing",
    title: "الفتيات يفهمن الإشارة الأولى!",
    speaker: "مريم",
    text: "مالت الفتيات إلى الأمام فوق المقعد الخشبيّ بفضولٍ وانتباه، وأشارت مريم بيدها قائلةً لصديقاتها بحماس: «انظرن! ياسمين تقول لن نتكلّم باللسان، وياسين يشير إلى عينيه كأنّه يقول: راقبن حركاتنا لتفهمن الفكرة!»",
  },
  {
    id: "yassin-invisible-wall",
    setting: "plaza-mime",
    session: "lesson13",
    phase: "العرض الصامت الأول",
    audience: "plaza-friend-response",
    yasmin: "yasmin-silent-bravo",
    yassin: "yassin-mime-wall",
    title: "الجدار الزجاجيّ الخياليّ",
    speaker: "التوأمان (دون نطق)",
    text: "رفعت ياسمين إبهامها فرحةً بذكاء الفتيات من غير أن تنطق، ثمّ تقدّم ياسين ومدّ كفّيه في الهواء بعينين مندهشتين كأنّ جدارًا زجاجيًّا أوقفه، فرفعت الصديقة يدها هاتفةً: «حركة يديه وعينيه جعلتنا نتخيّل جدارًا أمامنا!»",
    prompt: "يجرّب الأطفال تقليد لمس «الجدار الزجاجي الخيالي» في الهواء بوجوهٍ معبّرة من دون إصدار أيّ صوت.",
  },
  {
    id: "twins-posture-contrast",
    setting: "plaza-mime",
    session: "lesson13",
    phase: "شرح الوقفة",
    audience: "plaza-audience",
    yasmin: "yasmin-welcome",
    yassin: "yassin-slouch",
    title: "التوأمان يشرحان الوقفة بلا كلام",
    speaker: "التوأمان (دون نطق)",
    text: "أراد التوأمان أن يوضّحا شكل الوقفة المريحة من غير كلام؛ فحنى ياسين كتفيه ونظر إلى حذائه خجِلًا، بينما وقفت ياسمين بجانبه بظهرٍ معتدلٍ وقدمين ثابتتين ووجهٍ مبتسم، ونظرا إلى الفتيات كأنّهما يسألان: «أيّ الوقفتين أريح وأوضح؟»",
    example: "مقارنة صامتة جنبًا إلى جنب: انحناء ياسين ونظره إلى الأرض مقابل وقفة ياسمين المعتدلة المريحة.",
  },
  {
    id: "bench-puzzled-to-aha-posture",
    setting: "bench-front",
    session: "lesson13",
    phase: "دهشة الاكتشاف",
    bench: "bench-aha",
    title: "فهمنا الدرس الأوّل بلا كلمة!",
    speaker: "سارة",
    text: "أشرقت وجوه الفتيات الأربع على المقعد بالفرح، ورفعت سارة يدها قائلةً: «عجيب! فهمنا ما يقصدانه من غير حرف! وقفة ياسين المنحنية تُشعرنا بالتردّد، ووقفة ياسمين المعتدلة تُشعرنا بالثقة والراحة حتّى قبل أيّ كلام!»",
    prompt: "يسأل المعلم الأطفال: «كيف عرفت سارة الفرق بين الثقة والتردّد والتوأمان صامتان تمامًا؟»",
  },
  {
    id: "yasmin-flower-face",
    setting: "plaza-mime",
    session: "lesson13",
    phase: "تعبير الوجه",
    audience: "plaza-laila-response",
    yasmin: "yasmin-mime-flower",
    yassin: "yassin-calm-rest",
    title: "الوجه يرسم الخيال",
    speaker: "ليلى",
    text: "واصلت ياسمين التمثيل الصامت؛ فضمّت كفّيها كأنّها تفتح علبةً صغيرة، واتّسعت عيناها وأشرقت ابتسامتها كأنّ زهرةً جميلةً ظهرت أمامها، فرفعت ليلى يدها: «فهمت! تعبير وجهنا المبتسم يساعد مَن يسمعنا على تخيّل الفكرة والشعور بها!»",
  },
  {
    id: "speaker-stance-guide",
    setting: "guide",
    session: "lesson13",
    phase: "خطوات الوقفة",
    yasmin: "yasmin-welcome",
    yassin: "yassin-calm-rest",
    guideTopic: "posture",
    title: "أقف ثابتًا كالشجرة",
    speaker: "ما فهمته الفتيات",
    text: "أشار التوأمان بهدوءٍ إلى أقدامهما الثابتة، ثمّ أراحا كتفيهما وأخذا نفَسًا هادئًا، ونظرا بلطفٍ إلى الفتيات؛ فعرفت الفتيات ثلاث خطواتٍ للوقفة المريحة:",
    prompt: "يقف الأطفال في أماكنهم خمس ثوانٍ كالشجرة الثابتة: قدمان ثابتتان، وكتفان مرتاحان، ونفَسٌ هادئ.",
  },
  {
    id: "twins-explain-eye-contact",
    setting: "plaza-mime",
    session: "lesson13",
    phase: "نظرةٌ لطيفة للجميع",
    audience: "plaza-audience",
    yasmin: "yasmin-gaze",
    yassin: "yassin-point-eyes",
    title: "كيف تتكلّم العينان بلطف؟",
    speaker: "التوأمان (دون نطق)",
    text: "أشار ياسين مرّةً أخرى إلى عينيه، ثمّ حرّك رأسه ببطءٍ ولطفٍ من أوّل المقعد إلى وسطه إلى آخره، ينظر إلى كلّ فتاةٍ نظرةً دافئةً قصيرةً من غير أن يطيل النظر إلى واحدةٍ فقط، بينما وضعت ياسمين يدها على قلبها مطمئنةً.",
  },
  {
    id: "bench-listener-body-language",
    setting: "bench-front",
    session: "lesson13",
    phase: "جلسة المستمع",
    bench: "bench-listening",
    title: "جلسة المستمع تتكلّم أيضًا!",
    speaker: "ليلى ومريم",
    text: "جلست الفتيات الأربع بظهرٍ معتدلٍ ووجوهٍ مبتسمةٍ وهنّ يهززن رؤوسهنّ بلطف، فقالت ليلى لمريم: «حتّى لو نظر المتحدّث جانبًا لحظةً ليتذكّر فكرته ثمّ عاد إلينا فلا بأس، وانظري كيف تشجّع جلستنا الجميلة مَن يقف أمامنا!»",
    prompt: "نشاط ثنائي داخل الصف: يقف طفلان كالتوأمين الصامتين؛ يمثّل أحدهما شعورًا بوجهه ووقفته بلا كلام، ويجلس زملاؤه جلسة استماعٍ مشجّعة ليخمّنوا الشعور.",
  },

  // ───────── الجزء الثاني: التوأمان يشرحان حركة اليدين وموافقة الكلام بلا نطق ─────────
  {
    id: "bench-question-about-hands",
    setting: "bench-front",
    session: "lesson14",
    phase: "سؤال اليدين",
    bench: "bench-puzzled",
    title: "حيرةٌ جديدة: وماذا نفعل بأيدينا؟",
    speaker: "الصديقة وسارة",
    text: "نظرت الصديقة وسارة إلى أيديهما في حيرةٍ لطيفة، ونادت سارة التوأمين من فوق المقعد: «عرفنا كيف نقف وننظر ونبتسم... ولكن أين نضع أيدينا حين نتكلّم؟ هل نخفيهما خلف ظهرنا أم نتركهما جامدتين؟ اشرحا لنا بحركاتكما!»",
  },
  {
    id: "yassin-frames-presence-zone",
    setting: "plaza-mime",
    session: "lesson14",
    phase: "مكان اليدين",
    audience: "plaza-audience",
    yasmin: "yasmin-counting",
    yassin: "yassin-mime-zone",
    title: "ياسين يرسم مربّع اليدين في الهواء!",
    speaker: "التوأمان (دون نطق)",
    text: "ابتسم التوأمان من غير كلمة؛ فرسم ياسين بأصابعه مربّعًا خياليًّا مريحًا بين صدره وخصره بعيدًا عن وجهه، بينما رفعت ياسمين ثلاث أصابع واضحةً تشرح لهنّ ثلاث حركاتٍ بسيطةٍ لليدين!",
    example: "إشارة التوأمين: يدا ياسين ترسمان مربّعًا مريحًا لليدين (بين الصدر والخصر) + أصابع ياسمين تعدّ ثلاث حركات.",
  },
  {
    id: "presence-zone-guide",
    setting: "guide",
    session: "lesson14",
    phase: "حركات اليدين الثلاث",
    yasmin: "yasmin-counting",
    yassin: "yassin-size-gesture",
    guideTopic: "gestures",
    title: "مكان اليدين وحركاتهما الثلاث",
    speaker: "ما فهمته الفتيات",
    text: "مثّل التوأمان بهدوءٍ ثلاث حركاتٍ مريحةٍ لليدين بين الصدر والخصر: نفتح كفّينا للترحيب، ونعدّ بأصابعنا لترتيب الأفكار، ونوضّح بيدينا الكبير والصغير من غير أن نغطّي وجهنا.",
    prompt: "يرسم الأطفال بأيديهم مربّعًا مريحًا بين الصدر والخصر مثل ياسين، ثمّ يجرّبون الحركات الثلاث من غير كلام.",
  },
  {
    id: "bench-guessing-gestures",
    setting: "bench-front",
    session: "lesson14",
    phase: "فائدة حركة اليدين",
    bench: "bench-guessing",
    title: "الأيدي تساعدنا على الترتيب!",
    speaker: "مريم",
    text: "أشارت مريم بإصبعها مدهوشةً وهي تراقب التوأمين: «انظرن كم صارت الفكرة مرتّبةً حين عدّت ياسمين بأصابعها الثلاث، وكم صارت أوضح حين فتح ياسين كفّيه! تحريك اليدين بهدوءٍ يساعدنا على تذكّر كلامنا أيضًا!»",
  },
  {
    id: "twins-mime-fidgets",
    setting: "plaza-mime",
    session: "lesson14",
    phase: "تمثيل التشتيت",
    audience: "plaza-sara-response",
    yasmin: "yasmin-slouch",
    yassin: "yassin-slouch",
    title: "حركاتٌ تشغل مَن يسمعنا!",
    speaker: "التوأمان (تمثيل صامت طريف)",
    text: "تبادل التوأمان نظرةً مرحةً ومثّلا بصمتٍ مشهدًا طريفًا: أخذت ياسمين تشدّ طرف سترتها مرّةً بعد مرّة، وأخذ ياسين يعبث بياقته ويتمايل يمينًا ويسارًا، فرفعت سارة يدها ضاحكةً: «توقّفا! هذه الحركات أخذت انتباهنا عنكما!»",
    prompt: "يسأل المعلم الأطفال: «ما الحركات الصغيرة التي قد تشغل زملاءنا عن الاستماع إلى كلامنا؟»",
  },
  {
    id: "twins-calm-hand-rest",
    setting: "plaza-mime",
    session: "lesson14",
    phase: "راحة اليدين",
    audience: "plaza-laila-response",
    yasmin: "yasmin-silent-bravo",
    yassin: "yassin-calm-rest",
    title: "كيف تستريح يداي؟",
    speaker: "ليلى",
    text: "وضعت ياسمين يدها على صدرها مبتسمةً لكلام سارة، وأراح ياسين يديه بهدوءٍ أمام خصره، فرفعت ليلى يدها: «فهمت إشارتكما! عندما لا أشرح شيئًا بيديّ أتركهما مرتاحتين بهدوءٍ أمام خصري من غير شدّ!»",
  },
  {
    id: "twins-invite-spoken-test",
    setting: "plaza-mime",
    session: "lesson14",
    phase: "لعبة الصوت والحركة",
    audience: "plaza-maryam-response",
    yasmin: "yasmin-silent-shh",
    yassin: "yassin-slouch",
    title: "تجربةٌ عجيبة: تكلّمن على حركتنا!",
    speaker: "مريم",
    text: "أشارت ياسمين إلى فمها ثمّ إلى الفتيات تدعوهنّ لقول جملةٍ سعيدة بينما يقف ياسين بجانبها وقفةً منحنيةً حزينة! فرفعت مريم يدها وقالت الجملة وهي تنظر إلى وقفة ياسين الحزينة:",
    example: "مريم تقول: «أنا متحمّسةٌ جدًّا وسعيدةٌ بيومنا الجميل!» بينما يقف ياسين منحنِيًا ينظر إلى الأرض!",
    prompt: "يسأل المعلم الأطفال: «عندما سمعتم كلمة (متحمّسة وسعيدة) ورأيتم الوقفة الحزينة، أيّهما صدّقتم أكثر؟ ولماذا؟»",
  },
  {
    id: "bench-aha-harmony",
    setting: "bench-front",
    session: "lesson14",
    phase: "كلامي وحركتي معًا",
    bench: "bench-aha",
    title: "كلامي وحركتي يقولان الشيء نفسه!",
    speaker: "سارة والفتيات",
    text: "ضحكت الفتيات الأربع على المقعد في دهشةٍ كبيرة، وهتفت سارة: «الكلمات تقول سعيدة، لكنّ الوقفة الحزينة تقول عكس ذلك! يفهمنا النّاس ويصدّقوننا حين يتّفق كلامنا وصوتنا وحركة جسمنا معًا!»",
  },
  {
    id: "twins-bravo-harmony",
    setting: "plaza-mime",
    session: "lesson14",
    phase: "تشجيع التوأمين",
    audience: "plaza-audience",
    yasmin: "yasmin-silent-bravo",
    yassin: "yassin-welcome",
    title: "التوأمان يشجّعان الفتيات",
    speaker: "التوأمان (دون نطق)",
    text: "فرح ياسمين وياسين بذكاء الفتيات؛ فرفعت ياسمين إبهامها بابتسامةٍ صامتة، وفتح ياسين كفّه نحو وسط الساحة يدعو مريم للتقدّم وتجربة الكلام بصوتها وحركتها معًا!",
  },
  {
    id: "maryam-plaza-practice",
    setting: "maryam-practice",
    session: "lesson14",
    phase: "دور مريم",
    yasmin: "yasmin-silent-bravo",
    yassin: "yassin-calm-rest",
    title: "مريم في الساحة مع التوأمين",
    speaker: "مريم",
    text: "تقدّمت مريم إلى وسط الساحة وبجانبها التوأمان الصامتان يشجّعانها بابتسامتهما؛ مثّلت فكرتها بصمتٍ لحظةً، ثمّ وقفت بثبات، ونظرت إلى صديقاتها بابتسامة، وفتحت كفّيها بهدوءٍ قائلةً:",
    example: "«كنتُ أتساءل كيف سنتعلّم من صديقين صامتين... فاكتشفتُ اليوم أنّ حركاتنا الصادقة توضّح الفكرة وتفتح القلوب قبل الكلمات!»",
  },
  {
    id: "bench-applause-challenge",
    setting: "maryam-practice",
    session: "lesson14",
    phase: "تحدّي الساحة",
    yasmin: "yasmin-silent-bravo",
    yassin: "yassin-welcome",
    title: "رسالةٌ تُرى وتُسمع معًا",
    speaker: "الراوي",
    text: "صفّقت الصديقات الثلاث من المقعد الخشبيّ بحرارة، وأومأ التوأمان ياسمين وياسين برأسيهما فرحًا بوضوح صوت مريم وجمال وقفتها وحركة يديها.",
    prompt: "تحدّي التوأمين داخل الصف: يقف طفل (أو ثنائي) فيمثّل فكرةً قصيرةً بالحركة وحدها أوّلًا ليخمّنها زملاؤه، ثمّ يقولها بصوته الواضح وحركة جسمه المريحة معًا!",
  },
  {
    id: "station-five-finale",
    setting: "maryam-practice",
    session: "lesson14",
    phase: "ختام المحطة الخامسة",
    yasmin: "yasmin-welcome",
    yassin: "yassin-welcome",
    title: "صوتٌ واضح وجسدٌ صادق",
    speaker: "الراوي",
    text: "ودّعت الفتياتُ صديقيهنّ التوأمين الصامتين ياسمين وياسين بتحيّةٍ صامتةٍ دافئةٍ عند نافورة المسرح، وقد تعلّمن الجمع بين الصوت الواضح والحركة الصادقة المريحة، مستعدّاتٍ لمواصلة رحلتهنّ.",
    finale: true,
  },
];
