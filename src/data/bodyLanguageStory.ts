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
    focus: "فكّ شيفرة التمثيل الصامت للتوأمين الصامتين واكتشاف الوقفة المتزنة وتوزيع النظر وتعبيرات الوجه وحضور المستمع",
  },
  lesson14: {
    number: 14,
    label: "لغة الجسد (٢): اليدان والانسجام مع الكلام",
    focus: "قراءة شرح التوأمين الصامت لمنطقة الحضور والإيماءات الثلاث ومنع التشتيت ومطابقة الجسد مع الصوت والكلمة",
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
    text: "خرجت مريم وسارة وليلى وصديقتهن من المسرح وجلسن على المقعد الخشبي في ساحة النافورة المشمسة، حيث كُتب على لوحةٍ خشبيّةٍ أنيقةٍ قرب النافورة: «عرض التمثيل الصامت — التوأمان ياسمين وياسين».",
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
    text: "تقدّم التوأمان ياسمين وياسين إلى وسط الساحة بوقفةٍ متزنةٍ متناغمة، فلوّحا بتحيّةٍ لطيفةٍ وفتحا كفّيهما للفتيات بابتسامةٍ دافئة... لكنّهما لم ينطقا بكلمةٍ واحدة، حتّى عندما هتفت مريم: «أهلًا بكما! ماذا ستعلّماننا اليوم؟»",
  },
  {
    id: "girls-puzzled-on-bench",
    setting: "bench-front",
    session: "lesson13",
    phase: "حيرة الفتيات",
    bench: "bench-puzzled",
    title: "كيف سنتعلّم وهما صامتان؟!",
    speaker: "الفتيات على المقعد",
    text: "تبادلت الفتيات الأربع نظرات الحيرة والدهشة على المقعد الخشبي؛ فتحت صديقتهنّ كفّيها متسائلةً، ووضعت ليلى يدها على ذقنها بحيرة، وقالت مريم لسارة في تعجّب: «إنّهما لا يتكلّمان أبدًا! كيف سنتعلّم منهما شيئًا وهما صامتان لا ينطقان بحرف؟!»",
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
    text: "لاحظ التوأمان حيرة الفتيات، فلم ينطقا بكلمة، بل وضعت ياسمين إصبعها بلطفٍ على شفتيها المبتسمتين إشارةً إلى الصمت، وأشار ياسين بإصبعه إلى عينه ثمّ مدّ كفّه نحوهنّ بحماسٍ يحاول أن يشرح لهنّ: «لا نحتاج إلى اللسان... انظرن بعيونكنّ وسنشرح لكنّ بجسدنا!»",
    example: "رسالة التوأمين الصامتة: إصبع ياسمين على الشفتين (لا كلام) + إشارة ياسين إلى عينه وكفّه المفتوحة (شاهدن وستفهمن!).",
  },
  {
    id: "bench-leaning-guessing",
    setting: "bench-front",
    session: "lesson13",
    phase: "محاولة الفهم",
    bench: "bench-guessing",
    title: "الفتيات يفكّكن الإشارة الأولى!",
    speaker: "مريم",
    text: "مالت الفتيات إلى الأمام فوق المقعد الخشبيّ بفضولٍ وانتباه، وأشارت مريم بيدها قائلةً لصديقاتها بحماس: «انظرن! ياسمين تقول لن نتكلّم باللسان، وياسين يشير إلى عينيه كأنّه يقول: راقبن حركاتنا وافهمن الرسالة!»",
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
    text: "رفعت ياسمين إبهامها فرحةً بذكاء الفتيات من دون أن تنطق، ثمّ تقدّم ياسين وبسط كفّيه على مستوىٍ واحدٍ في الهواء الفارغ بعينين مندهشتين كأنّ جدارًا زجاجيًّا أوقفه، فرفعت الصديقة يدها هاتفةً: «كفّاه وعيناه صنعتا جدارًا نراه بلا وجود!»",
    prompt: "يجرّب الأطفال تقليد لمس «الجدار الزجاجي الخيالي» في الهواء بملامح وجه معبّرة من دون إصدار أيّ صوت.",
  },
  {
    id: "twins-posture-contrast",
    setting: "plaza-mime",
    session: "lesson13",
    phase: "شرح الوقفة بالصمت",
    audience: "plaza-audience",
    yasmin: "yasmin-welcome",
    yassin: "yassin-slouch",
    title: "التوأمان يشرحان الوقفة بلا كلام",
    speaker: "التوأمان (دون نطق)",
    text: "أراد التوأمان أن يشرحا سرّ الوقفة من دون نطق؛ فحنى ياسين كتفيه ونظر إلى حذائه متردّدًا، بينما وقفت ياسمين بجانبه معتدلةً ثابتة القدمين مشرقة الوجه، وأخذا ينقلان نظرهما إلى الفتيات يسألان بعينيهما: «ما الفرق بيننا؟»",
    example: "مقارنة صامتة جنبًا إلى جنب: انكماش ياسين ونظره إلى الأرض مقابل اعتدال ياسمين وثباتها.",
  },
  {
    id: "bench-puzzled-to-aha-posture",
    setting: "bench-front",
    session: "lesson13",
    phase: "دهشة الاكتشاف",
    bench: "bench-aha",
    title: "فهمنا الدرس الأوّل بلا كلمة!",
    speaker: "سارة",
    text: "أشرقت وجوه الفتيات الأربع على المقعد بالدهشة والفرح، ورفعت سارة يدها قائلةً: «عجيب! فهمنا ما يشرحانه من غير حرف! وقفة ياسين المنكمشة تجعلنا نشعر بالتردّد، ووقفة ياسمين المعتدلة تمنحنا الثقة حتّى قبل أيّ كلام!»",
    prompt: "يسأل المعلم الأطفال: «كيف استطاعت سارة أن تقرأ الثقة والتردّد والتوأمان صامتان تمامًا؟»",
  },
  {
    id: "yasmin-flower-face",
    setting: "plaza-mime",
    session: "lesson13",
    phase: "شرح تعبيرات الوجه",
    audience: "plaza-laila-response",
    yasmin: "yasmin-mime-flower",
    yassin: "yassin-calm-rest",
    title: "الوجه يرسم الخيال",
    speaker: "ليلى",
    text: "واصلت ياسمين الشرح الصامت؛ فضمّت كفّيها الفارغتين كأنّها تفتح صندوقًا صغيرًا، واتّسعت عيناها وأشرقت ابتسامتها كأنّ زهرةً تفتّحت أمامها، فرفعت ليلى يدها: «فهمت! ملامح الوجه الصادقة تجعل المستمع يرى الفكرة ويشعر بها!»",
  },
  {
    id: "speaker-stance-guide",
    setting: "guide",
    session: "lesson13",
    phase: "خلاصة الوقفة",
    yasmin: "yasmin-welcome",
    yassin: "yassin-calm-rest",
    guideTopic: "posture",
    title: "وقفة الشجرة المتزنة",
    speaker: "قراءة الفتيات لإشارات التوأمين",
    text: "أشار التوأمان بصمتٍ إلى أقدامهما الثابتة، ثمّ أرخيا أكتافهما مع نفَسٍ هادئ، ونقلا نظرهما بلطفٍ في أرجاء الساحة؛ فجمعت الفتياتُ القواعد الثلاث للوقفة المتزنة:",
    prompt: "يقف الأطفال في أماكنهم خمس ثوانٍ بوقفة «الشجرة المتزنة»: قدمان ثابتتان، كتفان مسترخيان، ونفَسٌ مريح.",
  },
  {
    id: "twins-explain-eye-contact",
    setting: "plaza-mime",
    session: "lesson13",
    phase: "شرح توزيع النظر",
    audience: "plaza-audience",
    yasmin: "yasmin-gaze",
    yassin: "yassin-point-eyes",
    title: "كيف تتكلّم العينان بلطف؟",
    speaker: "التوأمان (دون نطق)",
    text: "أشار ياسين مرّةً أخرى إلى عينيه، ثمّ حرّك رأسه ببطءٍ شديدٍ وودٍّ من أقصى المقعد إلى وسطه إلى طرفه الآخر، مانحًا كلّ فتاةٍ نظرةً هادئةً لثانيتين من دون تحديقٍ قاسٍ، بينما وضعت ياسمين كفّها على قلبها مطمئنةً.",
  },
  {
    id: "bench-listener-body-language",
    setting: "bench-front",
    session: "lesson13",
    phase: "حضور المستمع",
    bench: "bench-listening",
    title: "جلسة المستمع تتكلّم أيضًا!",
    speaker: "ليلى ومريم",
    text: "جلست الفتيات الأربع باعتدالٍ وإقبالٍ هادئ وأومأن برؤوسهنّ للتوأمين، فقالت ليلى لمريم: «حتّى إذا لمحت عينُ المتحدث جانبًا لحظةً ليتذكّر فكرته ثمّ عادت إلينا فهذا مريحٌ وطبيعي، وانظري كيف تشجّع جلستنا المصغيةُ مَن يقف أمامنا!»",
    prompt: "نشاط ثنائي داخل الصف: يقف طفلان كالتوأمين الصامتين؛ يمثّل أحدهما شعورًا بالوجه والعينين والوقفة بلا كلام، ويجلس زملاؤه بجلسة المستمع المشجّع لقراءة الرسالة.",
  },

  // ───────── الجزء الثاني: التوأمان يشرحان إيماءات اليدين والانسجام مع الكلام بلا نطق ─────────
  {
    id: "bench-question-about-hands",
    setting: "bench-front",
    session: "lesson14",
    phase: "سؤال اليدين",
    bench: "bench-puzzled",
    title: "حيرةٌ جديدة: وماذا نفعل بأيدينا؟",
    speaker: "الصديقة وسارة",
    text: "تطلّعت الصديقة وسارة إلى أيديهما في حيرةٍ لطيفة، ونادت سارة التوأمين من فوق المقعد: «عرفنا سرّ الوقفة والوجه والعينين... ولكن أين نضع أيدينا حين نتكلّم؟ هل نخفيهما أم نجمّدهما؟ اشرحا لنا بحركاتكما!»",
  },
  {
    id: "yassin-frames-presence-zone",
    setting: "plaza-mime",
    session: "lesson14",
    phase: "مربّع اليدين الصامت",
    audience: "plaza-audience",
    yasmin: "yasmin-counting",
    yassin: "yassin-mime-zone",
    title: "ياسين يرسم مربّع الحضور في الهواء!",
    speaker: "التوأمان (دون نطق)",
    text: "ابتسم التوأمان من غير كلمة؛ فرسم ياسين بأصابعه مستطيلًا خياليًّا بين صدره وخصره بعيدًا عن وجهه، بينما رفعت ياسمين ثلاث أصابع واضحةً داخل ذلك المربّع تشرح لهنّ أنّ لليدين منطقةً مريحةً وثلاث إشاراتٍ واضحة!",
    example: "شرحٌ صامت: يدَا ياسين تحدّدان «منطقة الحضور» (بين الصدر والخصر) + أصابع ياسمين تعدّ ثلاث إشارات.",
  },
  {
    id: "presence-zone-guide",
    setting: "guide",
    session: "lesson14",
    phase: "الإيماءات الثلاث",
    yasmin: "yasmin-counting",
    yassin: "yassin-size-gesture",
    guideTopic: "gestures",
    title: "منطقة الحضور والإيماءات الثلاث",
    speaker: "قراءة الفتيات لشرح التوأمين",
    text: "مثّل التوأمان بصمتٍ الإشارات الثلاث داخل منطقة الحضور: فتح الكفّين للترحيب والعرض، والتعداد بالأصابع لترتيب الأفكار، وفتح اليدين باعتدالٍ لتمثيل الحجم أو الاتجاه من دون تغطية الوجه.",
    prompt: "يرسم الأطفال بأيديهم مربّع «منطقة الحضور» مثل ياسين، ثمّ يجرّبون الإشارات الثلاث بصمتٍ تامّ.",
  },
  {
    id: "bench-guessing-gestures",
    setting: "bench-front",
    session: "lesson14",
    phase: "قراءة الإشارات",
    bench: "bench-guessing",
    title: "الأيدي تساعد العقل على الترتيب!",
    speaker: "مريم",
    text: "أشارت مريم بإصبعها مدهوشةً وهي تراقب التوأمين: «انظرن كم صارت الفكرة مرتّبةً حين رفعت ياسمين أصابعها الثلاث، وكم اتّضح الاتساع بكفَّي ياسين! تحريك اليدين بهدوءٍ يساعد المتحدث نفسه على تذكّر أفكاره بدل تجميدهما!»",
  },
  {
    id: "twins-mime-fidgets",
    setting: "plaza-mime",
    session: "lesson14",
    phase: "تمثيل التشتيت",
    audience: "plaza-sara-response",
    yasmin: "yasmin-slouch",
    yassin: "yassin-slouch",
    title: "مشهدٌ صامت للحركات المشتّتة!",
    speaker: "التوأمان (تمثيل صامت طريف)",
    text: "تبادل التوأمان غمزةً مرحةً ومثّلا بصمتٍ مشهدًا مبالغًا لطيفًا: أخذت ياسمين تشدّ طرف صديريها بلا توقّف، وأخذ ياسين يعبث بياقته ويتأرجح يمينًا ويسارًا، فرفعت سارة يدها ضاحكةً: «توقّفا! هذه الحركات سرقت انتباهنا تمامًا!»",
    prompt: "يسأل المعلم الأطفال: «ما الحركات العصبيّة الصغيرة التي قد تسرق انتباه المستمع عن كلامنا؟»",
  },
  {
    id: "twins-calm-hand-rest",
    setting: "plaza-mime",
    session: "lesson14",
    phase: "مرساة اليدين",
    audience: "plaza-laila-response",
    yasmin: "yasmin-silent-bravo",
    yassin: "yassin-calm-rest",
    title: "استراحة اليدين الهادئة",
    speaker: "ليلى",
    text: "صفّت ياسمين كفّها على صدرها مؤيّدةً كلام سارة بلا صوت، ووضع ياسين يديه مستريحتين بلطفٍ أمام خصره، فرفعت ليلى يدها: «فهمت إشارتكما! عندما لا تشرح اليدان فكرةً تستريحان بهدوءٍ أمام الخصر بلا شدّ!»",
  },
  {
    id: "twins-invite-spoken-test",
    setting: "plaza-mime",
    session: "lesson14",
    phase: "اختبار الصوت والجسد",
    audience: "plaza-maryam-response",
    yasmin: "yasmin-silent-shh",
    yassin: "yassin-slouch",
    title: "تجربةٌ عجيبة: تكلّمن على حركتنا!",
    speaker: "مريم",
    text: "أشارت ياسمين إلى فمها ثمّ إلى الفتيات تدعوهنّ للنطق بجملةٍ حماسيّة بينما يمثّل ياسين بجانبها وقفةً منكمشةً حزينة! فرفعت مريم يدها وقالت الجملة وهي تنظر إلى وقفة ياسين المنكمشة:",
    example: "مريم تنطق: «أنا متحمّسةٌ جدًّا وسعيدةٌ بيومنا الجميل!» بينما يمثّل ياسين الانكماش والنظر إلى الأرض!",
    prompt: "يسأل المعلم الأطفال: «عندما سمعتم كلمة (متحمّسة وسعيدة) ورأيتم وقفة الانكماش، أيّهما صدّقتم أكثر؟ ولماذا؟»",
  },
  {
    id: "bench-aha-harmony",
    setting: "bench-front",
    session: "lesson14",
    phase: "اكتشاف التوافق",
    bench: "bench-aha",
    title: "لا يصدّق القلبُ إلا الرسالة المتناغمة!",
    speaker: "سارة والفتيات",
    text: "ضحكت الفتيات الأربع على المقعد في دهشةٍ كبيرة، وهتفت سارة: «الكلمات تقول سعيدة، لكنّ الجسد المنكمش يقول عكس ذلك! لا تصل الرسالة صادقةً إلّا حين يتّفق الكلمة والصوت ولغة الجسد معًا!»",
  },
  {
    id: "twins-bravo-harmony",
    setting: "plaza-mime",
    session: "lesson14",
    phase: "التوافق الكامل",
    audience: "plaza-audience",
    yasmin: "yasmin-silent-bravo",
    yassin: "yassin-welcome",
    title: "تحيّة الفخر الصامتة من التوأمين",
    speaker: "التوأمان (دون نطق)",
    text: "أشرق وجها ياسمين وياسين اعتزازًا بالفتيات؛ فرفعت ياسمين إبهامها بابتسامةٍ فخورةٍ صامتة، وفتح ياسين كفّه نحو وسط الساحة يدعو مريم للتقدّم وتجربة الجمع بين التمثيل الصامت والإلقاء المنطوق!",
  },
  {
    id: "maryam-plaza-practice",
    setting: "maryam-practice",
    session: "lesson14",
    phase: "التطبيق الحي",
    yasmin: "yasmin-silent-bravo",
    yassin: "yassin-calm-rest",
    title: "مريم في الساحة مع التوأمين",
    speaker: "مريم",
    text: "تقدّمت مريم إلى وسط الساحة وبجانبها التوأمان الصامتان يشجّعانها بابتسامتهما؛ مثّلت فكرتها بصمتٍ لحظةً، ثمّ ثبّتت قدميها ووزّعت نظرها الدافئ وفتحت كفّيها في منطقة الحضور قائلةً:",
    example: "«كنتُ أتساءل كيف سنتعلّم من صديقين صامتين... فاكتشفتُ اليوم أنّ الجسد الصادق يشرح الفكرة ويفتح القلوب قبل الكلمات!»",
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
    text: "صفّقت الصديقات الثلاث من المقعد الخشبيّ بحرارة، وأومأ التوأمان ياسمين وياسين برأسيهما إشادةً بانسجام صوت مريم مع وقفتها وعينيها ويديها.",
    prompt: "تحدّي التوأمين داخل الصف: يقف طفل (أو ثنائي) فيشرح فكرةً قصيرةً بالتمثيل الصامت وحده أوّلًا ليخمّنها زملاؤه، ثمّ يعيدها بصوته المعبّر وجسده المتناغم معًا!",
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
    text: "ودّعت الفتياتُ صديقيهنّ التوأمين الصامتين ياسمين وياسين بتحيّةٍ صامتةٍ دافئةٍ عند نافورة المسرح، وقد جمعن بين قوّة الصوت وصدق لغة الجسد، مستعدّاتٍ لمواصلة رحلة المتحدث الواثق.",
    finale: true,
  },
];
