export type CreatorsClubSessionId = 15 | 16;

export const CREATORS_CLUB_SESSIONS: Record<
  CreatorsClubSessionId,
  { axis: string; question: string; title: string; label: string }
> = {
  15: {
    axis: 'محور الحديث المتكامل',
    question: 'كيف يصل كلامي واضحًا ومعبّرًا إلى مَن يسمعني؟',
    title: 'أقدم حديثًا وأتفاعل مع الجمهور',
    label: 'الإلقاء والتفاعل · الحصة 15',
  },
  16: {
    axis: 'محور الأداء الختامي',
    question: 'كيف أجمع مهاراتي وأختار خطوتي القادمة؟',
    title: 'أدائي الختامي واستعدادي للانتقال',
    label: 'الأداء الختامي · الحصة 16',
  },
};

export type ClubSetting =
  | 'library-whisper'
  | 'library-sami'
  | 'club-exterior'
  | 'club-interior'
  | 'sami-stage'
  | 'maryam-stage'
  | 'sara-stage'
  | 'laila-stage'
  | 'friend-stage'
  | 'group-stage'
  | 'all-girls-stage'
  | 'club-listening'
  | 'club-applause';

export type ClubGirl = 'maryam' | 'sara' | 'laila' | 'friend';
export type ClubGirlPose =
  | 'greet'
  | 'confident'
  | 'asking'
  | 'practice'
  | 'example'
  | 'explain'
  | 'reassure'
  | 'standing'
  | 'speaking'
  | 'wave'
  | 'introduce'
  | 'present'
  | 'intonate'
  | 'describe'
  | 'point'
  | 'listen'
  | 'respond'
  | 'thank'
  | 'proud';

export type ClubPerformer =
  | 'sami-monotone'
  | 'sami-expressive'
  | `${ClubGirl}-${ClubGirlPose}`;

export interface CreatorsClubScene {
  id: string;
  title: string;
  speaker: string;
  text: string;
  setting: ClubSetting;
  session?: CreatorsClubSessionId;
  phase?: 'نلاحظ' | 'نفهم' | 'نتدرّب' | 'نطبّق' | 'نراجع';
  performer?: ClubPerformer;
  performers?: readonly ClubPerformer[];
  guide?: 'integration' | 'finale-plan';
  example?: string;
  prompt?: string;
  finale?: boolean;
}

// الرحلة من طاولة المكتبة الهادئة إلى نادي المبدعين، حيث تُدمج المهارات
// في أداءٍ حقيقي: وضوح الإلقاء، وتنغيم الصوت، ولغة الجسد.
//
// ثبات الأعمار في الرسوم: مريم 8 سنوات وفي الصف الثالث، وسارة في الصف الثالث
// وقريبة منها؛ ليلى 10 سنوات وفي الصف الرابع؛ زميلتها في مرحلتها العمرية
// من غير رقم محدد؛ وسامي الأخ الأكبر. يجب أن يظهر فرق العمر في الطول
// وملامح الوجه وبنية الجسم، لا في الشعر والملابس فقط.
export const CREATORS_CLUB_STORY: readonly CreatorsClubScene[] = [
  {
    id: 'library-meeting',
    title: 'نلتقي كالعادة في المكتبة',
    speaker: 'الراوي',
    setting: 'library-whisper',
    text: 'التقت مريم وسارة وليلى وزميلتها حول طاولتهنّ في المكتبة كالعادة؛ أردن أن يجمعن في تدريبٍ واحد ما تعلّمْنَه: إلقاءً واضحًا، وتنغيمًا معبّرًا، ولغة جسد صادقة.',
  },
  {
    id: 'theatre-closed',
    title: 'المسرح مغلق اليوم',
    speaker: 'سارة',
    setting: 'library-whisper',
    text: 'فكّرنا أن نتدرّب في المسرح كما فعلنا من قبل، لكنّ أبوابه مغلقة اليوم، ولا نستطيع الدخول إلى القاعة.',
  },
  {
    id: 'library-quiet',
    title: 'لا نستطيع رفع أصواتنا',
    speaker: 'مريم',
    setting: 'library-whisper',
    text: 'المكتبة هادئة ولا يكون فيها ضجيج؛ لذلك لا نستطيع رفع أصواتنا أو تحريك أيدينا بحرية حتى لا نزعج القرّاء من حولنا.',
  },
  {
    id: 'whisper-practice',
    title: 'تدريبٌ بالهمس',
    speaker: 'ليلى',
    setting: 'library-whisper',
    text: 'حاولنا أن نتدرّب همسًا، لكنّ الهمس يخفي ألوان الصوت، ولا يتيح لنا أن نجرّب التنغيم والإيماءات كما ينبغي.',
    example: 'أنا أحبّ الرسم…',
  },
  {
    id: 'need-place',
    title: 'أين نتدرّب بحرية؟',
    speaker: 'زميلة ليلى',
    setting: 'library-whisper',
    text: 'نحتاج إلى مكانٍ مريح نستطيع فيه أن نتكلّم بوضوح، ونحرّك أجسامنا، ونستمع إلى بعضنا من غير أن نقلق أحدًا.',
  },
  {
    id: 'sami-arrives',
    title: 'كنت أبحث عنكنّ!',
    speaker: 'سامي',
    setting: 'library-sami',
    text: 'ليلى! مريم! كنت أبحث عنكما وعن صديقتيكما. ماذا تفعلن هنا؟',
  },
  {
    id: 'we-explain',
    title: 'نخبر سامي بما نحاوله',
    speaker: 'مريم وليلى',
    setting: 'library-sami',
    text: 'أردنا أن ندمج الإلقاء والتنغيم ولغة الجسد، لكنّ المسرح مغلق، والمكتبة هادئة لا نستطيع فيها التدرب بحرية.',
  },
  {
    id: 'sami-idea',
    title: 'لديّ مكانٌ مناسب',
    speaker: 'سامي',
    setting: 'library-sami',
    text: 'لديّ فكرة! هيا بنا إلى نادي المبدعين؛ فهناك مكانٌ واسع للحديث والحركة، ولن نزعج أحدًا أثناء تدريبنا.',
  },
  {
    id: 'to-club',
    title: 'إلى نادي المبدعين',
    speaker: 'الراوي',
    setting: 'club-exterior',
    text: 'مشى سامي مع ليلى ومريم وصديقتيهما إلى نادي المبدعين، وكانت الفتيات متحمّسات لتجربة ما تعلّمْنَه معًا.',
  },
  {
    id: 'club-welcome',
    title: 'مكانٌ لكلّ إبداع',
    speaker: 'سامي',
    setting: 'club-interior',
    text: 'هذا نادي المبدعين؛ يلتقي فيه الأطفال ليرسموا ويصنعوا ويحكوا القصص ويمثّلوا ويجرّبوا أفكارهم الإبداعية، ويمكننا نحن أن نتدرّب هنا.',
  },
  {
    id: 'club-free',
    title: 'نتكلّم ونتحرّك براحة',
    speaker: 'زميلة ليلى',
    setting: 'club-interior',
    text: 'هنا نستطيع أن نرفع أصواتنا باعتدال، ونقف ونشير ونتحرّك من غير ضجيجٍ يزعج القرّاء.',
  },

  // ───────── الحصة 15: دمج المهارات والتفاعل مع الجمهور ─────────
  {
    id: 'integration-map',
    title: 'ثلاث مهارات في أداءٍ واحد',
    speaker: 'سامي',
    setting: 'club-interior',
    session: 15,
    phase: 'نفهم',
    guide: 'integration',
    text: 'لنحاول الآن أن نجمع ثلاث مهارات: أقول الكلمات بوضوح، وألوّن نغمتي بحسب المعنى، وأجعل وقفتي ويدَيّ ونظري تساعد المستمع.',
    prompt: 'المعلم: ذكّر الأطفال بأن الهدف ليس الحفظ، بل أن يصل المعنى بوضوح وراحة.',
  },
  {
    id: 'monotone',
    title: 'كلامٌ بلا ألوان',
    speaker: 'سامي',
    setting: 'sami-stage',
    session: 15,
    phase: 'نلاحظ',
    performer: 'sami-monotone',
    text: 'استمعن أولًا إلى هذه المحاولة: أقول الكلمات بنغمةٍ واحدة، وأترك ذراعَيّ متيبّستين وأنظر إلى الأرض.',
    example: 'أنا أحبّ الرسم.',
  },
  {
    id: 'expressive',
    title: 'الكلمات نفسها… بأداءٍ حي',
    speaker: 'سامي',
    setting: 'sami-stage',
    session: 15,
    phase: 'نلاحظ',
    performer: 'sami-expressive',
    text: 'والآن أقول الكلمات نفسها: أوضح صوتي، وأُظهر كلمة «الرسم»، وأنظر إلىكنّ وأفتح كفّي بحركةٍ هادئة.',
    example: 'أنا أحبّ الرسم.',
  },
  {
    id: 'what-changed',
    title: 'ماذا تغيّر؟',
    speaker: 'سارة',
    setting: 'sami-stage',
    session: 15,
    phase: 'نلاحظ',
    performer: 'sami-expressive',
    text: 'تغيّرت نغمة صوتك، وصار نظرك إلينا، وساعدتنا حركة يدك على فهم الكلمة المهمّة. صار الكلام أوضح وأكثر حياة!',
  },
  {
    id: 'maryam-turn',
    title: 'مريم تجمع المهارات',
    speaker: 'مريم',
    setting: 'maryam-stage',
    session: 15,
    phase: 'نطبّق',
    performer: 'maryam-confident',
    text: 'سأقف براحة، وأبدأ بتحيةٍ واضحة، ثم أذكر اسمي وأحافظ على نظري قريبًا من وجوهكنّ.',
    example: 'مرحبًا! أنا مريم، وأحبّ أن أشارككنّ شيئًا جميلاً.',
  },
  {
    id: 'maryam-intonation',
    title: 'نغمةٌ تناسب المعنى',
    speaker: 'مريم',
    setting: 'maryam-stage',
    session: 15,
    phase: 'نطبّق',
    performer: 'maryam-asking',
    text: 'والآن أريد أن أعرف رأيكنّ، فسأجعل نغمتي تناسب السؤال وأفتح كفّي بلطف.',
    example: 'هل تحبّون الرسم مثلي؟',
  },
  {
    id: 'audience-listening',
    title: 'نستمع ونتفاعل',
    speaker: 'الراوي',
    setting: 'club-listening',
    session: 15,
    phase: 'نطبّق',
    text: 'استمع سامي وليلى وسارة والصديقة إلى مريم، وأومؤوا برؤوسهم لتشجيعها. كانوا يستمعون ويفكّرون في سؤالٍ لطيف.',
  },
  {
    id: 'audience-question',
    title: 'سؤالٌ من الجمهور',
    speaker: 'ليلى',
    setting: 'club-listening',
    session: 15,
    phase: 'نطبّق',
    text: 'أعجبني كلامك يا مريم! ما اللون الذي تحبّين استعماله عندما ترسمين؟',
  },
  {
    id: 'maryam-answer',
    title: 'أجيب وأكمل حديثي',
    speaker: 'مريم',
    setting: 'maryam-stage',
    session: 15,
    phase: 'نطبّق',
    performer: 'maryam-greet',
    text: 'أستمع إلى السؤال كاملًا، ثم أجيب بهدوء وأعود إلى فكرة حديثي من غير ارتباك.',
    example: 'أحبّ اللون الأخضر لأنّه يذكّرني بالأشجار. لذلك أرسم حديقتنا كثيرًا.',
  },
  {
    id: 'sara-turn',
    title: 'سارة تقدّم نفسها وموضوعها',
    speaker: 'سارة',
    setting: 'sara-stage',
    session: 15,
    phase: 'نطبّق',
    performer: 'sara-introduce',
    text: 'أقف براحة كما تعلّمنا، وأبدأ بتحية ثم أعرّف بنفسي وأذكر موضوعي في جملة قصيرة وواضحة.',
    example: 'مرحبًا! أنا سارة، وأحبّ القراءة. سأحدّثكم عن قصّةٍ أعجبتني.',
  },
  {
    id: 'sara-intonation',
    title: 'سارة تسأل بنغمةٍ واضحة',
    speaker: 'سارة',
    setting: 'sara-stage',
    session: 15,
    phase: 'نطبّق',
    performer: 'sara-intonate',
    text: 'أجعل نغمة صوتي تناسب السؤال، وأرفع كفّي بلطف وأنتظر حتى يصل السؤال إلى أصدقائي.',
    example: 'هل تحبّون الحكايات التي نتعلّم منها شيئًا جديدًا؟',
  },
  {
    id: 'friend-turn',
    title: 'زميلة ليلى تقدّم فكرتها',
    speaker: 'زميلة ليلى',
    setting: 'friend-stage',
    session: 15,
    phase: 'نطبّق',
    performer: 'friend-introduce',
    text: 'أبدأ بتحية، ثم أقول ما أحبّ بوضوح، وأُبقي يديّ قريبتين من جسمي ووجهي نحو المستمعين.',
    example: 'مرحبًا! يسعدني أن أشارككم ما أحبّ: أشجار حديقة الحيّ وأزهارها.',
  },
  {
    id: 'friend-intonation',
    title: 'نغمةٌ وحركةٌ تساعدان المعنى',
    speaker: 'زميلة ليلى',
    setting: 'friend-stage',
    session: 15,
    phase: 'نطبّق',
    performer: 'friend-intonate',
    text: 'ألوّن نغمتي بحسب المعنى، وأستعمل كفّي المفتوحة بهدوء بدل أن أحرّكها بلا هدف.',
    example: 'هل تحبّون الجلوس قرب الأشجار مثلي؟',
  },
  {
    id: 'laila-turn',
    title: 'ليلى تضيف إشارةً لطيفة',
    speaker: 'ليلى',
    setting: 'laila-stage',
    session: 15,
    phase: 'نطبّق',
    performer: 'laila-point',
    text: 'سأشير إلى الشيء بكفّي المفتوحة من غير أن أدير ظهري للمستمعين، وأُبقي صوتي واضحًا وحركتي قريبةً من معنى كلامي.',
    example: 'انظروا إلى هذه اللوحة؛ فيها أشجارٌ وأزهار.',
  },
  {
    id: 'group-practice',
    title: 'نتدرّب معًا',
    speaker: 'مريم وليلى',
    setting: 'all-girls-stage',
    session: 15,
    phase: 'نتدرّب',
    performers: ['maryam-describe', 'sara-intonate', 'laila-point', 'friend-present'],
    text: 'نقف معًا على المنصة، ونتدرّب على جملةٍ واحدة بأصواتٍ واضحة ونغماتٍ مناسبة وحركاتٍ هادئة، ثم نتبادل الأدوار.',
    example: 'ما أجمل أن نتعلّم ونبدع معًا!',
    prompt: 'المعلم: ادعُ الأطفال إلى تجربة الجملة مع زميل، مع إتاحة الاكتفاء بالمشاهدة أو الإشارة.',
  },
  {
    id: 'feedback',
    title: 'نلاحظ ونشجّع',
    speaker: 'سامي',
    setting: 'all-girls-stage',
    session: 15,
    phase: 'نراجع',
    performers: ['maryam-proud', 'sara-listen', 'laila-respond', 'friend-proud'],
    text: 'رأيتكنّ تجمعن بين الصوت والنغمة والحركة. يمكننا أن نقول لزميلتنا شيئًا أعجبنا، ثم نقترح خطوةً صغيرة واحدة للتحسين.',
  },

  // ───────── الحصة 16: الأداء الختامي والاستعداد للمستوى التالي ─────────
  {
    id: 'finale-plan',
    title: 'أستعدّ لأدائي الختامي',
    speaker: 'مريم',
    setting: 'club-interior',
    session: 16,
    phase: 'نراجع',
    guide: 'finale-plan',
    text: 'أختار موضوعًا أعرفه، وأرسم خريطةً صغيرة: بدايةٌ وفيها تحية، ووسطٌ فيه فكرتان، وخاتمةٌ فيها شكر. ثم أراجع الصوت والنغمة ولغة الجسد.',
    prompt: 'المعلم: امنح الأطفال وقتًا لاختيار موضوعٍ مألوف وترتيب ثلاث كلمات مفتاحية قبل العرض.',
  },
  {
    id: 'finale-start',
    title: 'نبدأ بالتحية والتعريف',
    speaker: 'الفتيات',
    setting: 'all-girls-stage',
    session: 16,
    phase: 'نطبّق',
    performers: ['maryam-wave', 'sara-wave', 'laila-wave', 'friend-wave'],
    text: 'تقف الفتيات معًا بوقفةٍ مريحة، ويلوّحن للجمهور ويبدأن العرض بتحيةٍ واضحة قبل أن تقدّم كلّ واحدة نفسها.',
    example: 'مرحبًا بكم! يسعدنا أن نشارككم ما تعلّمناه.',
  },
  {
    id: 'finale-middle',
    title: 'وسطٌ فيه أصواتنا وأجسادنا',
    speaker: 'الفتيات',
    setting: 'all-girls-stage',
    session: 16,
    phase: 'نطبّق',
    performers: ['maryam-present', 'sara-describe', 'laila-intonate', 'friend-point'],
    text: 'تقدّم كلّ واحدة فكرتها بجملٍ قصيرة، وتُظهر الكلمات المهمّة بنغمتها، وتستعمل يديها ونظراتها بهدوءٍ لتصف ما تريد.',
    example: 'أرسم الأشجار… أحبّ القصص… انظروا إلى الأزهار الجميلة!',
  },
  {
    id: 'finale-question',
    title: 'سؤالٌ للجمهور',
    speaker: 'مريم',
    setting: 'maryam-stage',
    session: 16,
    phase: 'نطبّق',
    performer: 'maryam-intonate',
    text: 'أتفاعل مع أصدقائي بسؤالٍ واضح، ثم أنتظر وأستمع إلى الإجابة من غير مقاطعة.',
    example: 'ما الشيء الجميل الذي تحبّون رسمه أو صنعه؟',
  },
  {
    id: 'finale-audience',
    title: 'يستجيب الجمهور',
    speaker: 'الراوي',
    setting: 'club-listening',
    session: 16,
    phase: 'نطبّق',
    text: 'استمع سامي وليلى وسارة والصديقة إلى سؤال مريم. أشارت سارة إلى لوحةٍ في النادي، وابتسم سامي منتظرًا أن تكمل مريم حديثها.',
  },
  {
    id: 'finale-answer',
    title: 'أجيب وأختم بلطف',
    speaker: 'مريم',
    setting: 'maryam-stage',
    session: 16,
    phase: 'نطبّق',
    performer: 'maryam-thank',
    text: 'أجيب عن المشاركة القصيرة، ثم أعود إلى خاتمتي وأشكر أصدقائي على حسن استماعهم.',
    example: 'فكرة جميلة يا سارة! شكرًا لاستماعكم، وكان هذا حديثي.',
  },
  {
    id: 'finale-sara',
    title: 'سارة تقدّم عرضها',
    speaker: 'سارة',
    setting: 'sara-stage',
    session: 16,
    phase: 'نطبّق',
    performer: 'sara-present',
    text: 'تقدّم سارة عرضها هي أيضًا: تعرّف بنفسها، وتذكر موضوعها، وتلوّن نغمتها، وتشير بيدها إلى الفكرة من غير تسرّع.',
    example: 'أنا سارة. أحبّ القصص، وسأروي لكم موقفًا قصيرًا بنغمةٍ تناسب شخصياته.',
  },
  {
    id: 'finale-laila',
    title: 'ليلى تجمع الصوت والحركة',
    speaker: 'ليلى',
    setting: 'laila-stage',
    session: 16,
    phase: 'نطبّق',
    performer: 'laila-describe',
    text: 'تجمع ليلى ما تعلّمناه في عرضها: وقفةٌ ثابتة، ونظرةٌ إلى المستمعين، ونغمةٌ واضحة، وحركةٌ تصف المعنى.',
    example: 'أنا ليلى. سأصف لكم حديقتنا، وأستعمل يديّ لأساعدكم على تخيّل الأشجار والأزهار.',
  },
  {
    id: 'finale-friend',
    title: 'زميلة ليلى تكمل العرض',
    speaker: 'زميلة ليلى',
    setting: 'friend-stage',
    session: 16,
    phase: 'نطبّق',
    performer: 'friend-point',
    text: 'تقدّم زميلة ليلى موضوعها هي أيضًا؛ فتحيّة الجمهور، وتشرح فكرتها، ثم تشير إلى الصورة التي في خيالها وتسأل سؤالًا قصيرًا.',
    example: 'أحبّ حديقة الحيّ. انظروا إلى الأشجار الجميلة… هل تحبّون زيارتها مثلي؟',
  },
  {
    id: 'skill-proud',
    title: 'مهارةٌ نفتخر بها',
    speaker: 'الفتيات',
    setting: 'all-girls-stage',
    session: 16,
    phase: 'نراجع',
    performers: ['maryam-proud', 'sara-proud', 'laila-proud', 'friend-proud'],
    text: 'نحن فخورات لأنّنا صرنا نجمع بين الصوت الواضح والنغمة المعبّرة ولغة الجسد، ونستطيع أن نستجيب لأسئلة الجمهور.',
  },
  {
    id: 'next-step',
    title: 'خطوةٌ نتدرّب عليها',
    speaker: 'الفتيات',
    setting: 'all-girls-stage',
    session: 16,
    phase: 'نراجع',
    performers: ['maryam-listen', 'sara-present', 'laila-respond', 'friend-listen'],
    text: 'سنواصل تدريب وقفتنا ونظراتنا وحركات أيدينا. تختار كلّ واحدة منّا خطوةً صغيرة تناسبها للمستوى التالي.',
    prompt: 'المعلم: ساعد كل طفل على تسمية مهارة أتقنها وخطوة واحدة واضحة للمستوى التالي.',
  },
  {
    id: 'club-applause-scene',
    title: 'أداءٌ يصل إلى القلوب',
    speaker: 'سامي',
    setting: 'all-girls-stage',
    session: 16,
    phase: 'نراجع',
    performers: ['maryam-thank', 'sara-thank', 'laila-thank', 'friend-thank'],
    text: 'صفّق سامي والأصدقاء للفتيات؛ فقد قدّمن تحيةً وتعريفًا وبدايةً ووسطًا وخاتمة، وتفاعلن مع الأسئلة بأصواتٍ واضحة وحركاتٍ صادقة.',
  },
  {
    id: 'finale',
    title: 'صوتٌ واضح وجسدٌ معبّر',
    speaker: 'الراوي',
    setting: 'all-girls-stage',
    session: 16,
    phase: 'نراجع',
    performers: ['maryam-proud', 'sara-proud', 'laila-proud', 'friend-proud'],
    finale: true,
    text: 'في نادي المبدعين قدّمت الفتيات عرضهنّ كاملًا: عرّفن بأنفسهنّ، وألقين بوضوح، ولوّنّ نغماتهنّ، واستعملن لغة الجسد، واستمعن إلى الجمهور وأجبن عن أسئلته. وهكذا صرن مستعدّاتٍ للمرحلة التالية!',
  },
];