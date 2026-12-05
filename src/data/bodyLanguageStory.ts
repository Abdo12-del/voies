export type BodyLanguageSessionId = "lesson13" | "lesson14";

export type PlazaAudiencePose =
  | "plaza-audience"
  | "plaza-maryam-response"
  | "plaza-sara-response"
  | "plaza-laila-response"
  | "plaza-friend-response";

export type BenchFrontPose =
  | "bench-puzzled"
  | "bench-surprised"
  | "bench-guessing"
  | "bench-aha"
  | "bench-listening";

export type SamiPose =
  | "sami-surprised"
  | "sami-greeting-twins"
  | "sami-theatre-regular"
  | "sami-introducing"
  | "sami-proud-wave";

export type YasminPose =
  | "yasmin-welcome"
  | "yasmin-wave"
  | "yasmin-dont-know"
  | "yasmin-gesture-person"
  | "yasmin-joy"
  | "yasmin-empathy"
  | "yasmin-silent-shh"
  | "yasmin-silent-bravo"
  | "yasmin-slouch"
  | "yasmin-mime-flower"
  | "yasmin-counting"
  | "yasmin-gaze";

export type YassinPose =
  | "yassin-welcome"
  | "yassin-introduce-self"
  | "yassin-point-thing"
  | "yassin-surprise"
  | "yassin-thinking"
  | "yassin-point-eyes"
  | "yassin-mime-zone"
  | "yassin-slouch"
  | "yassin-mime-wall"
  | "yassin-size-gesture"
  | "yassin-calm-rest";

export type BodyLanguageGuideTopic =
  | "posture"
  | "emotions"
  | "everyday"
  | "gestures";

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
  sami?: SamiPose;
  yasmin?: YasminPose;
  yassin?: YassinPose;
  guideTopic?: BodyLanguageGuideTopic;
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
    label: "لغة الجسد (١): الترحيب والوقفة وحركات المشاعر",
    focus:
      "نتعلّم من التوأمين الصامتين حركتَي الترحيب وتعريف النفس، والوقفة المريحة، والنظر اللطيف، وحركات المشاعر",
  },
  lesson14: {
    number: 14,
    label: "لغة الجسد (٢): لا أعرف والإشارة وحركة اليدين",
    focus:
      "نتعلّم حركة «لا أعرف»، والإشارة لشخصٍ ولشيء، وتحريك اليدين بهدوءٍ عند الحديث، وصدق الحركة مع الكلام",
  },
};

export const BODY_LANGUAGE_STORY: BodyLanguageScene[] = [
  // ───────── الجزء الأول: الترحيب، تعريف النفس، الوقفة، النظر، وحركات المشاعر ─────────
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
    phase: "حركة الترحيب",
    audience: "plaza-audience",
    yasmin: "yasmin-wave",
    yassin: "yassin-welcome",
    title: "حركة الترحيب بلا حرفٍ واحد!",
    speaker: "التوأمان (تمثيل صامت)",
    text: "تقدّم التوأمان ياسمين وياسين إلى وسط الساحة بوقفةٍ هادئة؛ فرفعت ياسمين يدها تلوّح بتحيّةٍ دافئة، وفتح ياسين كفّيه مرحّبًا بالفتيات بابتسامةٍ لطيفة... لكنّهما لم ينطقا بكلمةٍ واحدة!",
    example:
      "حركة الترحيب: نلوّح بيدنا بلطفٍ أو نفتح كفّينا بابتسامةٍ دافئةٍ تقول «أهلًا بكم!» قبل أيّ كلام.",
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
    prompt:
      "يسأل المعلم الأطفال: «انظروا إلى حيرة الفتيات على المقعد! برأيكم، هل يستطيع التوأمان أن يشرحا لهنّ درسًا كاملًا من غير أن ينطقا بكلمةٍ واحدة؟ وكيف؟»",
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
    example:
      "إشارة التوأمين: إصبع ياسمين على الشفتين (من غير كلام) + إشارة ياسين إلى عينه وكفّه المفتوحة (شاهدن وستفهمن!).",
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
    id: "twins-self-intro-mime",
    setting: "plaza-mime",
    session: "lesson13",
    phase: "تعريف النفس",
    audience: "plaza-maryam-response",
    yasmin: "yasmin-silent-bravo",
    yassin: "yassin-introduce-self",
    title: "حركة تعريف النفس: «أنا...»",
    speaker: "مريم",
    text: "وقف ياسين معتدلًا ووضع كفّه المفتوحة برفقٍ على وسط صدره بابتسامةٍ هادئةٍ واثقة، كأنّه يقول بلا صوت: «أنا ياسين!»؛ فرفعت مريم يدها فرحةً: «فهمت! عندما أعرّف بنفسي أضع كفّي برفقٍ على صدري وأقول اسمي بثقة!»",
    example:
      "حركة الترحيب وتعريف النفس معًا: ألوّح بيدي مبتسمًا «أهلًا بكم»، ثمّ أضع كفّي برفقٍ على صدري «أنا...».",
    prompt:
      "يقف كلّ طفلٍ في مكانه، يلوّح بيده للترحيب، ثمّ يضع كفّه برفقٍ على صدره ويقول بصوتٍ واضح: «أهلًا بكم، أنا...».",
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
    prompt:
      "يجرّب الأطفال تقليد لمس «الجدار الزجاجي الخيالي» في الهواء بوجوهٍ معبّرة من دون إصدار أيّ صوت.",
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
    example:
      "مقارنة صامتة جنبًا إلى جنب: انحناء ياسين ونظره إلى الأرض مقابل وقفة ياسمين المعتدلة المريحة.",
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
    prompt:
      "يسأل المعلم الأطفال: «كيف عرفت سارة الفرق بين الثقة والتردّد والتوأمان صامتان تمامًا؟»",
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
    prompt:
      "يقف الأطفال في أماكنهم خمس ثوانٍ كالشجرة الثابتة: قدمان ثابتتان، وكتفان مرتاحان، ونفَسٌ هادئ.",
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
    id: "yasmin-flower-face",
    setting: "plaza-mime",
    session: "lesson13",
    phase: "تعبير الوجه",
    audience: "plaza-laila-response",
    yasmin: "yasmin-mime-flower",
    yassin: "yassin-calm-rest",
    title: "الوجه يرسم الخيال",
    speaker: "ليلى",
    text: "ضمّت ياسمين كفّيها كأنّها تفتح علبةً صغيرة، واتّسعت عيناها وأشرقت ابتسامتها كأنّ زهرةً جميلةً ظهرت أمامها، فرفعت ليلى يدها: «فهمت! تعبير وجهنا المبتسم يساعد مَن يسمعنا على تخيّل الفكرة والشعور بها!»",
  },
  {
    id: "twins-emotions-joy-surprise",
    setting: "plaza-mime",
    session: "lesson13",
    phase: "حركات المشاعر (١)",
    audience: "plaza-sara-response",
    yasmin: "yasmin-joy",
    yassin: "yassin-surprise",
    title: "حركات المشاعر: الفرح والدهشة!",
    speaker: "سارة",
    text: "مثّل التوأمان بصمتٍ حركتين واضحتين للمشاعر: فتحت ياسمين ذراعيها عاليًا بابتسامةٍ واسعةٍ تمثّل الفرح والحماس، ورفع ياسين كفّيه المفتوحتين قرب خدّيه بعينين متّسعتين يمثّل الدهشة والتعجّب! فهتفت سارة: «عرفنا الشعورين فورًا من الوجه واليدين!»",
    example:
      "حركة الفرح: ابتسامةٌ مشرقة وذراعان مفتوحتان بحيويّة · حركة الدهشة: عينان متّسعتان وكفّان مرفوعتان بلطف.",
  },
  {
    id: "twins-emotions-thinking-empathy",
    setting: "plaza-mime",
    session: "lesson13",
    phase: "حركات المشاعر (٢)",
    audience: "plaza-laila-response",
    yasmin: "yasmin-empathy",
    yassin: "yassin-thinking",
    title: "حركات المشاعر: التفكير والتعاطف!",
    speaker: "ليلى",
    text: "بدّل التوأمان حركتهما بهدوء: وضع ياسين يده على ذقنه ونظر إلى الأعلى متأمّلًا في حركة التفكير، وضمّت ياسمين كفّيها بحنانٍ على صدرها بملامح رقيقةٍ تمثّل التعاطف والحنان، فقالت ليلى: «حركات المشاعر تجعل مَن يسمعنا يعيش القصّة بقلبه!»",
    prompt:
      "لعبة المشاعر الصامتة: يسمّي المعلم شعورًا (فرح، دهشة، تفكير، تعاطف)، فيمثّله الأطفال بوجوههم وأيديهم من غير صوت!",
  },
  {
    id: "emotions-guide",
    setting: "guide",
    session: "lesson13",
    phase: "ملخّص المشاعر",
    yasmin: "yasmin-joy",
    yassin: "yassin-surprise",
    guideTopic: "emotions",
    title: "كيف تظهر مشاعري في حركتي؟",
    speaker: "ما فهمته الفتيات",
    text: "تعلّمت الفتيات من عرض التوأمين الصامت كيف يظهر الشعور الصادق في الوجه واليدين والوقفة معًا:",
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
    prompt:
      "نشاط ثنائي داخل الصف: يقف طفلان كالتوأمين الصامتين؛ يمثّل أحدهما شعورًا بوجهه ويديه بلا كلام، ويجلس زملاؤه جلسة استماعٍ مشجّعة ليخمّنوا الشعور.",
  },

  // ───────── الجزء الثاني: «لا أعرف»، الإشارة لشخص ولشيء، تحريك اليدين عند الحديث، وصدق الكلام ─────────
  {
    id: "bench-question-about-hands",
    setting: "bench-front",
    session: "lesson14",
    phase: "سؤال اليدين",
    bench: "bench-puzzled",
    title: "حيرةٌ جديدة: وماذا نفعل بأيدينا؟",
    speaker: "الصديقة وسارة",
    text: "نظرت الصديقة وسارة إلى أيديهما في حيرةٍ لطيفة، ونادت سارة التوأمين من فوق المقعد: «عرفنا الترحيب وتعريف النفس وحركات المشاعر... ولكن كيف تتحرّك أيدينا إن لم نعرف الجواب، أو أردنا الإشارة لشخصٍ أو لشيء، أو أخذنا نشرح فكرتنا؟»",
  },
  {
    id: "twins-dont-know-gesture",
    setting: "plaza-mime",
    session: "lesson14",
    phase: "حركة «لا أعرف»",
    audience: "plaza-friend-response",
    yasmin: "yasmin-dont-know",
    yassin: "yassin-thinking",
    title: "حركة «لا أعرف» بصدقٍ وهدوء!",
    speaker: "الصديقة",
    text: "سألت الصديقة التوأمين مازحةً: «هل تعرفان كم عصفورًا طار فوق المسرح اليوم؟» ففكّر ياسين لحظةً، ثمّ رفعت ياسمين كفّيها المفتوحتين إلى الأعلى ورفعت كتفيها بلطفٍ بملامح صادقةٍ هادئة، فهتفت الصديقة: «إنّها حركة (لا أعرف)! صادقةٌ وهادئة من غير خجلٍ ولا ارتباك!»",
    example:
      "حركة «لا أعرف»: أرفع كفّيّ المفتوحتين إلى الأعلى مع رفعةٍ لطيفةٍ للكتفين وأقول بصدق: «لا أعرف الآن، سأبحث وأتأكّد».",
    prompt:
      "يجرّب الأطفال حركة «لا أعرف» بهدوءٍ وابتسامةٍ صادقة مع قول: «لا أعرف بعد، سأسأل وأتعلّم!».",
  },
  {
    id: "twins-gesture-to-person",
    setting: "plaza-mime",
    session: "lesson14",
    phase: "الإشارة لشخص",
    audience: "plaza-maryam-response",
    yasmin: "yasmin-gesture-person",
    yassin: "yassin-welcome",
    title: "حركة الإشارة لشخصٍ بلطف!",
    speaker: "مريم",
    text: "أرادت ياسمين أن تشير إلى مريم الجالسة على المقعد؛ فلم تمدّ إصبعًا حادًّا في وجهها، بل مدّت كفّها المفتوحة بلطفٍ نحوها ونظرت إليها بودّ، فرفعت مريم يدها معجبةً: «ما أجمل هذا الأدب! نشير إلى النّاس بكفٍّ مفتوحةٍ لطيفة، لا بإصبعٍ حادّ!»",
    example:
      "حركة الإشارة لشخص: أمدّ كفّي المفتوحة نحوه بلطفٍ وأنظر إليه بودّ وأنا أقول: «كما قال زميلي...» أو «تفضّل يا صديقي».",
  },
  {
    id: "twins-point-to-thing",
    setting: "plaza-mime",
    session: "lesson14",
    phase: "الإشارة لشيء",
    audience: "plaza-laila-response",
    yasmin: "yasmin-empathy",
    yassin: "yassin-point-thing",
    title: "حركة الإشارة لشيءٍ في المكان!",
    speaker: "ليلى",
    text: "أراد ياسين أن يلفت نظر الفتيات إلى باب المسرح الكبير وشعاره المنحوت؛ فمدّ ذراعه ويده بوضوحٍ نحوه ونظر إليه لمحةً سريعة، مع بقاء جسمه وصدره مواجِهين للفتيات من غير أن يدير ظهره لهنّ! فقالت ليلى: «هكذا نشير إلى اللوحة أو الشيء بوضوحٍ ونبقى مواجِهين لمَن يسمعنا!»",
    prompt:
      "يتدرّب الأطفال على الحركتين: يشيرون بكفٍّ مفتوحةٍ لطيفةٍ إلى زميلٍ في الصفّ، ثمّ يشيرون بيدٍ ممدودةٍ واضحةٍ إلى السبّورة مع بقاء وجوههم نحو زملائهم!",
  },
  {
    id: "everyday-gestures-guide",
    setting: "guide",
    session: "lesson14",
    phase: "حركات التواصل اليوميّة",
    yasmin: "yasmin-dont-know",
    yassin: "yassin-introduce-self",
    guideTopic: "everyday",
    title: "الترحيب والتعريف و«لا أعرف»",
    speaker: "ما فهمته الفتيات",
    text: "راجعت الفتيات مع التوأمين ثلاث حركاتٍ واضحةٍ نحتاج إليها في كلّ حوارٍ أو عرضٍ أمام الصفّ:",
  },
  {
    id: "yassin-frames-presence-zone",
    setting: "plaza-mime",
    session: "lesson14",
    phase: "تحريك اليدين عند الحديث",
    audience: "plaza-audience",
    yasmin: "yasmin-counting",
    yassin: "yassin-mime-zone",
    title: "كيف نحرّك يدينا عند الحديث؟",
    speaker: "التوأمان (دون نطق)",
    text: "ابتسم التوأمان ليشرحا كيف تتحرّك اليدان أثناء الشرح والقصّة؛ فرسم ياسين بأصابعه مربّعًا مريحًا بين صدره وخصره بعيدًا عن وجهه، وعدّت ياسمين بأصابعها بهدوءٍ لتوضّح كيف ترافق اليدان الكلام لترتيب الأفكار ووصف الأشياء!",
    example:
      "تحريك اليدين عند الحديث: نحرّكهما بهدوءٍ بين الصدر والخصر لنعدّ الأفكار ونصف الأشياء من غير أن نغطّي وجهنا.",
  },
  {
    id: "presence-zone-guide",
    setting: "guide",
    session: "lesson14",
    phase: "الإشارة وحركة اليدين",
    yasmin: "yasmin-gesture-person",
    yassin: "yassin-size-gesture",
    guideTopic: "gestures",
    title: "الإشارة وتحريك اليدين عند الحديث",
    speaker: "ما فهمته الفتيات",
    text: "جمعت الفتيات أهمّ ثلاث قواعد للإشارة وتحريك اليدين أثناء الحديث أمام الآخرين:",
    prompt:
      "يجرّب الأطفال شرح فكرةٍ من ثلاث خطواتٍ مع تحريك اليدين بهدوءٍ بين الصدر والخصر: أعدّ بأصابعي، وأصف الكبير والصغير بيديّ.",
  },
  {
    id: "bench-guessing-gestures",
    setting: "bench-front",
    session: "lesson14",
    phase: "فائدة حركة اليدين",
    bench: "bench-guessing",
    title: "الأيدي تساعدنا على الشرح والترتيب!",
    speaker: "مريم",
    text: "أشارت مريم بإصبعها مدهوشةً وهي تراقب التوأمين: «انظرن كم صارت الفكرة مرتّبةً حين عدّت ياسمين بأصابعها، وكم صارت أوضح حين حرّك ياسين يديه بهدوء! تحريك اليدين عند الحديث يساعدنا على تذكّر كلامنا أيضًا!»",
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
    prompt:
      "يسأل المعلم الأطفال: «ما الفرق بين تحريك اليدين بهدوءٍ لتوضيح الحديث، وبين الحركات المشتّتة كشدّ الملابس؟»",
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
    text: "وضعت ياسمين يدها على صدرها مبتسمةً لكلام سارة، وأراح ياسين يديه بهدوءٍ أمام خصره، فرفعت ليلى يدها: «فهمت إشارتكما! أحرّك يديّ بهدوءٍ عندما أشرح، وعندما أتوقّف أتركهما مرتاحتين أمام خصري من غير شدّ!»",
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
    example:
      "مريم تقول: «أنا متحمّسةٌ جدًّا وسعيدةٌ بيومنا الجميل!» بينما يقف ياسين منحنِيًا ينظر إلى الأرض!",
    prompt:
      "يسأل المعلم الأطفال: «عندما سمعتم كلمة (متحمّسة وسعيدة) ورأيتم الوقفة الحزينة، أيّهما صدّقتم أكثر؟ ولماذا؟»",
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
    text: "فرح ياسمين وياسين بذكاء الفتيات؛ فرفعت ياسمين إبهامها بابتسامةٍ صامتة، وفتح ياسين كفّه بلطفٍ نحو وسط الساحة يدعو مريم للتقدّم وتجربة جميع الحركات مع صوتها الواضح!",
  },
  {
    id: "maryam-plaza-practice",
    setting: "maryam-practice",
    session: "lesson14",
    phase: "دور مريم",
    yasmin: "yasmin-silent-bravo",
    yassin: "yassin-calm-rest",
    title: "مريم تطبّق الحركات في الساحة",
    speaker: "مريم",
    text: "تقدّمت مريم إلى وسط الساحة؛ فلوّحت للترحيب، ووضعت كفّها برفقٍ على صدرها تعرّف بنفسها، ثمّ أشارت بكفّها المفتوحة لصديقاتها وبيدها الواضحة لباب المسرح، وحرّكت يديها بهدوءٍ معبّرةً عن فرحها وهي تقول:",
    example:
      "«أهلًا بكنّ، أنا مريم! انظرن إلى هذا المسرح الجميل؛ تعلّمتُ اليوم مع صديقَينا الرائعَين كيف ترحّب يداي وتشرحان وتعبّران بصدق!»",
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
    text: "صفّقت الصديقات الثلاث من المقعد الخشبيّ بحرارة، وأومأ التوأمان ياسمين وياسين برأسيهما فرحًا بوضوح صوت مريم وجمال وقفتها وإشاراتها وحركة يديها.",
    prompt:
      "تحدّي الساحة داخل الصف: يقف كلّ طفلٍ فيلوّح للترحيب، ويضع كفّه على صدره ليقول اسمه، ويشير بكفّه لزميله وبيده لشيءٍ في الصفّ، ويحكي جملةً معبّرةً بوجهه ويديه!",
  },
  {
    id: "sami-surprise-arrival",
    setting: "plaza-mime",
    session: "lesson14",
    phase: "قدوم الأخ سامي",
    audience: "plaza-maryam-response",
    sami: "sami-surprised",
    yasmin: "yasmin-gaze",
    yassin: "yassin-calm-rest",
    title: "مفاجأةٌ في ساحة المسرح!",
    speaker: "سامي (أخو ليلى ومريم)",
    text: "وبعد أن أنهت مريم عرضها وعادت إلى المقعد فرحةً، أقبل أخوهما سامي نحو باب المسرح كعادته، فتوقّف فجأةً في الساحة وعيناه متّسعتان من الدهشة والفرح حين رأى أختَيه ليلى ومريم وصديقتيهما، وهتف متفاجئًا: «ليلى؟! مريم؟! أنتنّ هنا في ساحة المسرح؟!»",
  },
  {
    id: "girls-surprised-by-sami",
    setting: "bench-front",
    session: "lesson14",
    phase: "دهشة الفتيات",
    bench: "bench-surprised",
    title: "أخونا سامي هنا؟!",
    speaker: "مريم وليلى",
    text: "التفتت الفتيات الأربع بدهشةٍ وفرحٍ نحو سامي الواقف أمامهنّ يلوّح لهنّ، واتّسعت عيون مريم وليلى سرورًا بقدومه المفاجئ، وهتفت مريم بفرح: «أخي سامي؟! يا للمفاجأة الجميلة! كنّا نتعلّم أروع الحركات في هذه الساحة!»",
  },
  {
    id: "sami-knows-the-twins",
    setting: "plaza-mime",
    session: "lesson14",
    phase: "سامي يعرف الشقيقَين",
    audience: "plaza-sara-response",
    sami: "sami-greeting-twins",
    yasmin: "yasmin-welcome",
    yassin: "yassin-introduce-self",
    title: "لقد تعرّفتنّ على الشقيقَين!",
    speaker: "سامي",
    text: "وضع سامي كفّه على صدره بابتسامةٍ دافئةٍ وأشار بكفّه المفتوحة بلطفٍ نحو ياسمين وياسين فردّا تحيّته الصامتة بمودّة، ثمّ قال لأختَيه وصديقتيهما: «لقد تعرّفتنّ إذن على الشقيقَين ياسمين وياسين! أنا أعرفهما جيّدًا!»",
  },
  {
    id: "sami-theatre-regular",
    setting: "plaza-mime",
    session: "lesson14",
    phase: "زائر المسرح الدائم",
    audience: "plaza-maryam-response",
    sami: "sami-theatre-regular",
    yasmin: "yasmin-silent-bravo",
    yassin: "yassin-calm-rest",
    title: "أحبّ عروض المسرح دائماً!",
    speaker: "سامي",
    text: "أشار سامي بيده نحو المسرح الكبير خلفه قائلًا بحماس: «أنا آتي دائمًا إلى هذا المسرح وأحبّ مشاهدة عروض الشقيقَين الصامتة؛ فكلّ حركةٍ منهما تشرح المعنى بوضوحٍ وجمال!»",
  },
  {
    id: "sami-praises-girls",
    setting: "plaza-mime",
    session: "lesson14",
    phase: "تشجيع سامي",
    audience: "plaza-sara-response",
    sami: "sami-introducing",
    yasmin: "yasmin-gaze",
    yassin: "yassin-introduce-self",
    title: "فخورٌ بما تعلّمتنّه اليوم!",
    speaker: "سامي",
    text: "التفت سامي بكفّه المفتوحة نحو أختَيه وصديقتيهما مشجّعًا وقال: «كم أنا فخورٌ بكنّ! الآن صارت لكنّ وقفةٌ مريحةٌ وإشاراتٌ لطيفةٌ ترافق صوتكنّ الواضح في كلّ مكان!»",
  },
  {
    id: "station-five-finale",
    setting: "plaza-mime",
    session: "lesson14",
    phase: "ختام المحطة الخامسة",
    audience: "plaza-audience",
    sami: "sami-proud-wave",
    yasmin: "yasmin-wave",
    yassin: "yassin-introduce-self",
    title: "صوتٌ واضح وجسدٌ صادق",
    speaker: "الراوي",
    text: "لوّح سامي والفتياتُ للشقيقَين الصامتَين ياسمين وياسين بتلويحةٍ دافئةٍ عند نافورة المسرح، مستعدّاتٍ لمواصلة رحلتهنّ بصوتٍ واضحٍ وحركةٍ صادقةٍ مريحة.",
    finale: true,
  },
];
