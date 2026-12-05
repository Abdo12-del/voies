export type CurriculumSessionId = 9 | 10 | 11 | 12;

export const THEATRE_CURRICULUM_SESSIONS: Record<
  CurriculumSessionId,
  { axis: string; question: string; title: string; label: string }
> = {
  9: {
    axis: 'محور القراءة المعبّرة',
    question: 'هل نقرأ لنفهم ويَفهمنا مَن يسمعنا؟',
    title: 'فهم القصة والوقف عند الفاصلة والنقطة',
    label: 'القراءة المعبّرة · الحصة 9',
  },
  10: {
    axis: 'محور القراءة المعبّرة',
    question: 'هل نقرأ لنفهم ويَفهمنا مَن يسمعنا؟',
    title: 'تلوين نغمة الصوت وتمييز شخصيات القصة',
    label: 'القراءة المعبّرة · الحصة 10',
  },
  11: {
    axis: 'محور الصوت الواضح',
    question: 'هل يصل صوتي واضحًا ومريحًا من غير صراخ؟',
    title: 'وضوح الصوت والنفَس الهادئ والسرعة المريحة',
    label: 'صوتٌ واضحٌ ومريح · الحصة 11',
  },
  12: {
    axis: 'محور الصوت الواضح',
    question: 'هل يصل صوتي واضحًا ومريحًا من غير صراخ؟',
    title: 'تلوين الصوت والوقفات ومناسبة الموقف',
    label: 'صوتٌ واضحٌ ومريح · الحصة 12',
  },
};

export type TheatreScene = {
  title: string;
  speaker: string;
  text: string;
  setting: 'classroom' | 'library' | 'outside' | 'doorway' | 'foyer' | 'auditorium' | 'stage' | 'voice' | 'performance' | 'paper';
  session?: CurriculumSessionId;
  performer?: 'maryam' | 'sara' | 'laila' | 'friend' | 'maryam-speaking';
  paperLines?: readonly string[];
  voicePose?: 'explaining' | 'throat';
  voicePart?: 'air' | 'folds' | 'mouth';
  actor?: 'actor-nabil' | 'actor-calm' | 'actor-question' | 'actor-wonder' | 'actor-reading' | 'actor-project' | 'actor-monotone';
  coach?: 'coach-hadi' | 'coach-listen' | 'coach-pause' | 'coach-breathing';
  audience?: 'audience' | 'audience-response' | 'audience-sara-response' | 'audience-laila-response' | 'audience-friend-response';
  phase?: 'نلاحظ' | 'نفهم' | 'نتدرّب' | 'نمثّل' | 'نطبّق' | 'نراجع';
  example?: string;
  prompt?: string;
  finale?: boolean;
};

// The examples are performed by the classroom teacher, not by a simulated audio player.
export const THEATRE_STORY: readonly TheatreScene[] = [
  // التمهيد والانتقال من القسم والمكتبة إلى المسرح
  {title:'أفكارنا جاهزة',speaker:'مريم',setting:'classroom',text:'ساعدتنا الأسئلة والكلمات على جمع أفكارنا. أريد الآن أن أقرأ وأتحدث بطريقة يفهمها من يستمع إليّ.'},
  {title:'نقرأ ونستمع',speaker:'المعلمة',setting:'classroom',text:'القراءة الواعية والأداء الواضح يجعلان المعنى قريبًا من القلوب. جرّبن قراءة قصة تحببنها بصوت مريح.'},
  {title:'سؤال في المكتبة',speaker:'سارة',setting:'library',text:'جمعنا أفكارنا وقرأنا معًا، لكن كيف نقرأ لنفهم ويَفهمنا مَن يسمعنا، وكيف يصل صوتنا واضحًا وممتعًا من غير صراخ؟'},
  {title:'فكرة الأستاذ',speaker:'أستاذ المطالعة',setting:'library',text:'في المسرح ستتعلّمن مع الممثلَين نبيل وهادي كيف تقرأن بتعبيرٍ جميل وتتحدّثن بصوتٍ واضحٍ ومريح خطوةً خطوة!'},
  {title:'زيارة المسرح',speaker:'الراوي',setting:'outside',text:'وصلت الفتيات إلى المسرح، وتوقّفن أمام واجهته الجميلة قبل الدخول.'},
  {title:'عند المدخل',speaker:'مريم',setting:'doorway',text:'انظرن إلى هذا المدخل الجميل! هيا ندخل معًا لنكتشف المسرح.'},
  {title:'في بهو المسرح',speaker:'سارة',setting:'foyer',text:'وصلنا إلى البهو. أرى باب القاعة مفتوحًا، وأستطيع رؤية الستارة الحمراء في الداخل!'},
  {title:'ندخل القاعة',speaker:'الراوي',setting:'auditorium',audience:'audience',text:'دخلت الفتيات قاعة المسرح وجلسن معًا في انتظار لقاء الممثلين.'},

  // ───────── المحور 5: القراءة التعبيرية (هل يقرأ ليفهم ويُفهم؟) ─────────
  // الحصة 9: فهم النص والطلاقة والوقف والوصل
  {title:'صوت له ألوان',session:9,phase:'نلاحظ',speaker:'نبيل، الممثل',setting:'stage',actor:'actor-nabil',coach:'coach-listen',audience:'audience',text:'أهلًا بكن! في مسرحنا نسأل أولًا: عندما نقرأ نصًّا، هل نردد الكلمات فقط أم نقرأ لنفهم ويُفهم كلامنا؟',prompt:'المعلم: رحّب بالأطفال واسألهم: ماذا يحدث إذا قرأنا نصًّا بسرعة دون أن نفهم معناه؟'},
  {title:'كلام متّصل بلا وقفة',session:9,phase:'نلاحظ',speaker:'نبيل، الممثل',setting:'stage',actor:'actor-monotone',coach:'coach-listen',audience:'audience',text:'استمعن إليّ حين أصل الجمل كلها دفعةً واحدة من غير توقّف.',example:'خرج سامي صباحًا نسي حقيبته عاد إلى البيت',prompt:'المعلم: اقرأ المثال متّصلًا بسرعة بصوت مريح، ثم اسأل: هل كانت القصة واضحة من المرة الأولى؟'},
  {title:'الوقف يوضّح المعنى',session:9,phase:'نلاحظ',speaker:'مريم',setting:'stage',actor:'actor-reading',coach:'coach-pause',audience:'audience-response',text:'عندما توقّفتَ بين الجمل، فهمتُ ما حدث لسامي خطوةً بعد خطوة.',example:'خرج سامي صباحًا. نسي حقيبته، فعاد إلى البيت.',prompt:'المعلم: أعد القراءة بوقفة لطيفة عند الفاصلة والنقطة، ودع الأطفال يقارنون بين القراءتين.'},
  {title:'نفهم النص أولًا',session:9,phase:'نفهم',speaker:'هادي، الممثل',setting:'stage',actor:'actor-reading',coach:'coach-hadi',audience:'audience',text:'قبل أن أرفع صوتي بالقراءة، أنظر إلى الجملة وأفهم معناها: عمّن تتحدث؟ وما الفكرة فيها؟',prompt:'المعلم: اعرض جملة قصيرة واسأل عن معناها بكلمات الأطفال قبل قراءتها جهريًا.'},
  {title:'أين نقف؟',session:9,phase:'نفهم',speaker:'هادي، الممثل',setting:'stage',actor:'actor-reading',coach:'coach-pause',audience:'audience',text:'الوقفة تفصل بين الأفكار وتساعد المستمع على الفهم. علامات الترقيم ترشدنا إلى مواضع الوقف والوصل.',example:'أحب الرسم. أرسم الأشجار والزهور.',prompt:'المعلم: اقرأ الجملتين متصلتين، ثم أعدهما بوقفة عند النقطة. أيهما أوضح للمستمع؟'},
  {title:'متى نصل ومتى نقف؟',session:9,phase:'نفهم',speaker:'نبيل، الممثل',setting:'stage',actor:'actor-reading',coach:'coach-pause',audience:'audience',text:'نصل الكلمات المترابطة في المعنى، ونقف وقفة خفيفة عند الفاصلة، ووقفة أتمّ عند النقطة.',example:'في الصباح، فتحت سلمى النافذة.',prompt:'المعلم: أشر إلى الفاصلة والنقطة، وبيّن كيف تفسد الوقفة الخاطئة بعد كلمة «في» أو «فتحت» ترابط المعنى.'},
  {title:'نقرأ الكلمات المترابطة معًا',session:9,phase:'نتدرّب',speaker:'نبيل، الممثل',setting:'stage',actor:'actor-reading',coach:'coach-listen',audience:'audience',text:'نقرأ الكلمات المرتبطة ببعضها معًا، بدل التوقف بعد كل كلمة كأنها كلمات متفرقة.',example:'بعد المدرسة، أرسم الأشجار والزهور.',prompt:'المعلم: اقرأ حتى الفاصلة، قف قليلًا ثم أكمل. اقرأ مرة أخرى مع الأطفال بصوت مريح.'},
  {title:'قراءةٌ هادئة بلا تسرّع',session:9,phase:'نتدرّب',speaker:'هادي، الممثل',setting:'stage',actor:'actor-calm',coach:'coach-pause',audience:'audience',text:'القراءة الجميلة ليست سباقًا؛ أقرأ الكلمات صحيحةً ومترابطةً بسرعة مريحة تسمح لي ولمَن يسمعني بالفهم.',example:'أختار قصة، وأقرؤها مع صديقتي.',prompt:'المعلم: نمذج قراءة هادئة مترابطة، وامنح الطفل وقتًا وساعده في الكلمة الصعبة دون استعجال.'},
  {title:'سارة تقرأ مع الفاصلة والنقطة',session:9,phase:'نتدرّب',speaker:'سارة',setting:'stage',actor:'actor-reading',coach:'coach-listen',audience:'audience-sara-response',text:'سأقرأ الجملتين وأتوقّف عند الفاصلة والنقطة حتى يفهم الجميع الفكرة.',example:'جلستُ في المكتبة، وفتحتُ كتابي. كانت الصور جميلة.',prompt:'المعلم: ادعُ متطوعين لقراءة المثال وملاحظة الوقفة الخفيفة عند الفاصلة والتامة عند النقطة.'},
  {title:'ليلى تختبر الفهم والوقف',session:9,phase:'نتدرّب',speaker:'ليلى',setting:'stage',actor:'actor-calm',coach:'coach-hadi',audience:'audience-laila-response',text:'عندما أفهم الجملة وأقرأ الكلمات المترابطة معًا وأقف في المكان الصحيح، تصبح قراءتي واضحة وممتعة.',prompt:'المعلم: اطلب من كل طفل ذكر ما فهمه من الجملة بعد قراءتها؛ لا إلزام بالحفظ.'},

  // الحصة 10: تلوين نغمة الصوت وتمييز شخصيات القصة
  {title:'من الوقف إلى التعبير',session:10,phase:'نلاحظ',speaker:'هادي، الممثل',setting:'stage',actor:'actor-nabil',coach:'coach-hadi',audience:'audience',text:'في لقائنا الجديد نضيف لونًا آخر للقراءة: كيف يوضّح صوتنا المعنى والمشاعر وأصوات الشخصيات في القصة؟',prompt:'المعلم: هيّئ الأطفال للاستماع إلى الجملة الواحدة حين يتغير معناها بصوتك.'},
  {title:'هل هي معلومة؟',session:10,phase:'نلاحظ',speaker:'نبيل، الممثل',setting:'stage',actor:'actor-calm',coach:'coach-listen',audience:'audience',text:'أخبر صديقي بما حدث اليوم.',example:'وصلتِ اليوم.',prompt:'المعلم: قل الجملة كخبر بصوت مريح. ماذا أخبرتُ صديقي؟'},
  {title:'أم سؤال؟',session:10,phase:'نلاحظ',speaker:'نبيل، الممثل',setting:'stage',actor:'actor-question',coach:'coach-listen',audience:'audience',text:'والآن أريد أن أعرف إن كنتِ قد وصلتِ.',example:'وصلتِ اليوم؟',prompt:'المعلم: قل الكلمات نفسها كسؤال. هل كنتُ أخبر أم أسأل؟ استمع للمحاولات.'},
  {title:'نكتشف الفرق',session:10,phase:'نلاحظ',speaker:'مريم',setting:'stage',actor:'actor-calm',coach:'coach-hadi',audience:'audience-response',text:'الكلمات نفسها تقريبًا، لكنني سمعت فرقًا في نغمة الصوت، ففهمت أن الثانية سؤال.',prompt:'المعلم: أعد الجملتين ودع الأطفال يصفون ما سمعوه بكلماتهم أو بإشارة.'},
  {title:'كيف تتلوّن نغمة صوتي؟',session:10,phase:'نفهم',speaker:'هادي، الممثل',setting:'stage',actor:'actor-calm',coach:'coach-hadi',audience:'audience',text:'تتغيّر نغمة صوتنا ونحن نقرأ أو نتكلّم؛ فترتفع أو تهدأ لتوضّح المعنى لمن يسمعنا.',prompt:'المعلم: مثّل ارتفاع النغمة وهدوءها بيدك وأنت تتحدث، ودع الأطفال يقلّدونك إن أحبّوا.'},
  {title:'كيف أُظهر الكلمة المهمّة؟',session:10,phase:'نفهم',speaker:'هادي، الممثل',setting:'stage',actor:'actor-nabil',coach:'coach-hadi',audience:'audience',text:'نُظهر الكلمة الأهمّ في الجملة بصوتٍ أوضح قليلًا من غير صراخ، ليعرف مَن يسمعنا ما نركّز عليه.',example:'أقرأُ القصةَ مساءً.',prompt:'المعلم: اقرأ المثال مرّة بإبراز «القصة» ومرّة بإبراز «مساءً»، واسأل: ما المعلومة الأهم في كل مرة؟'},
  {title:'صوت يقدّم خبرًا',session:10,phase:'نتدرّب',speaker:'نبيل، الممثل',setting:'stage',actor:'actor-calm',coach:'coach-listen',audience:'audience',text:'أخبركنّ بشيء أحبّه. أقول الجملة بوضوح وأنهي فكرتي براحة.',example:'أحب الرسم.',prompt:'المعلم: اقرأ نموذجًا، ثم اقرأ مع الأطفال، وبعدها ادعُ من يرغب إلى المحاولة.'},
  {title:'دوري في الإخبار',session:10,phase:'نتدرّب',speaker:'سارة',setting:'stage',actor:'actor-calm',coach:'coach-listen',audience:'audience-sara-response',text:'يمكنني أن أخبركم عمّا أحبه أنا أيضًا، مع إظهار الكلمة المهمة بلطف.',example:'أحب قراءة القصص.',prompt:'المعلم: اطلب من الأطفال إكمال «أحبّ…» شفهيًا، وملاحظة الكلمة الأبرز في جملتهم.'},
  {title:'صوت يسأل',session:10,phase:'نتدرّب',speaker:'نبيل، الممثل',setting:'stage',actor:'actor-question',coach:'coach-listen',audience:'audience',text:'أسأل لأعرف جوابًا. استمعوا إلى نغمة السؤال في هذا الموقف.',example:'هل تحبين الرسم؟',prompt:'المعلم: أدِّ السؤال، ثم دع الأطفال يردّدونه معك ويجربونه مع زميل.'},
  {title:'أسئلة مختلفة',session:10,phase:'نفهم',speaker:'هادي، الممثل',setting:'stage',actor:'actor-question',coach:'coach-hadi',audience:'audience',text:'قد تختلف نغمة السؤال بحسب كلماته والموقف؛ ليس لكل سؤال لحن واحد يجب تقليده.',example:'هل تحب الرسم؟ أين ترسم؟',prompt:'المعلم: اقرأ السؤالين بطبيعية واسأل: ماذا يريد السائل أن يعرف في كل مرة؟'},
  {title:'صوت يتعجّب',session:10,phase:'نتدرّب',speaker:'نبيل، الممثل',setting:'stage',actor:'actor-wonder',coach:'coach-listen',audience:'audience',text:'أرى لوحة جميلة فأعبّر عن إعجابي. أغيّر نغمتي بما يناسب الدهشة، دون أن أصرخ.',example:'ما أجمل هذه اللوحة!',prompt:'المعلم: مثّل الإعجاب بصوت مريح، ثم ادعُ الأطفال إلى المحاولة.'},
  {title:'خبرٌ أم سؤالٌ أم تعجّب؟',session:10,phase:'نتدرّب',speaker:'هادي، الممثل',setting:'stage',actor:'actor-calm',coach:'coach-hadi',audience:'audience',text:'نخبر، أو نسأل، أو نتعجّب. العلامات تساعدنا على فهم المعنى، ونستمع أيضًا إلى نغمة الصوت.',example:'هذه لوحة جميلة. هل أعجبتك؟ ما أجمل ألوانها!',prompt:'المعلم: اقرأ الجمل واحدة واحدة. يبيّن الأطفال شفهيًا أو بالإشارة: خبر أم سؤال أم تعجب؟'},
  {title:'الراوي وشخصيات القصة',session:10,phase:'نفهم',speaker:'نبيل، الممثل',setting:'stage',actor:'actor-reading',coach:'coach-listen',audience:'audience',text:'في القصص نميّز بصوتنا بين الراوي الذي يحكي بهدوء، وبين كل شخصية وما تشعر به حين تتكلّم.',example:'فتح طارق الحقيبة، ثم قال بفرح: وجدتُ ألواني!',prompt:'المعلم: اقرأ كلام الراوي بهدوء وجملة طارق بفرح مريح، واسأل: متى سمعتُم الراوي ومتى سمعتُم طارقًا؟'},
  {title:'موقف في الحديقة',session:10,phase:'نمثّل',speaker:'نبيل وهادي',setting:'stage',actor:'actor-question',coach:'coach-hadi',audience:'audience',text:'يلتقي صديقان في الحديقة. نميّز صوت كل شخصية ونلاحظ السؤال والجواب والإعجاب.',example:'نبيل: هل تحب الحديقة؟ هادي: نعم، أحب أشجارها. نبيل: ما أجملها!',prompt:'المعلم: اقرأ الأدوار أولًا، ثم ادعُ طفلين لتبادلها؛ يمكنهما القراءة دون حفظ.'},
  {title:'نفهم الحوار',session:10,phase:'نمثّل',speaker:'سارة',setting:'stage',actor:'actor-calm',coach:'coach-listen',audience:'audience-sara-response',text:'سمعت سؤالًا ثم جوابًا هادئًا ثم إعجابًا، وتميّزت كل شخصية بصوتها الطبيعي.',prompt:'المعلم: اسأل: كيف اختلف أداء نبيل عن هادي؟ وأعد الجملة لمن يحتاج.'},
  {title:'موقف في المكتبة',session:10,phase:'نمثّل',speaker:'نبيل وهادي',setting:'stage',actor:'actor-question',coach:'coach-hadi',audience:'audience',text:'يبحث صديقان عن قصة ليقرآها معًا، ويتغير الصوت بحسب الموقف والشخصية.',example:'نبيل: أين القصة؟ هادي: القصة على الرف. نبيل: وجدتها! شكرًا لك.',prompt:'المعلم: مثّل الحوار ثم بدّل الأدوار بين طفلين مع مراعاة شعور البحث ثم الفرح بالعثور عليها.'},
  {title:'نستعد للقراءة على المسرح',session:10,phase:'نطبّق',speaker:'هادي، الممثل',setting:'stage',actor:'actor-calm',coach:'coach-hadi',audience:'audience',text:'الآن تصعد كل واحدة منكنّ لتقرأ ورقتها بفهمٍ ووقفةٍ مريحةٍ وصوتٍ معبّر.',prompt:'المعلم: شجّع التمهل وفهم الجمل الثلاث قبل الأداء؛ القراءة من الورقة لا تتطلب حفظًا.'},
  {title:'دور مريم على المسرح',session:10,phase:'نطبّق',speaker:'الراوي',setting:'performance',performer:'maryam',text:'تقدّمت مريم إلى المسرح، وأعطاها هادي ورقة لتتدرّب على القراءة المعبّرة.',prompt:'المعلم: أخبر الأطفال أن الكاميرا ستقترب من الورقة، ثم انتقل إليها.'},
  {title:'ورقة مريم: الرسم',session:10,phase:'نطبّق',speaker:'مريم',setting:'paper',performer:'maryam',text:'لنقرأ مع مريم بصوت واضح ومريح.',paperLines:['أُحِبُّ الرَّسْمَ.','أَرْسُمُ زَهْرَةً بَعْدَ الْمَدْرَسَةِ.','مَا أَجْمَلَ أَلْوَانَهَا!'],prompt:'المعلم: اقرأ نموذجًا، ثم ادعُ الأطفال للقراءة. أين نقف؟ كيف نُظهر الإعجاب دون صراخ؟'},
  {title:'دور سارة على المسرح',session:10,phase:'نطبّق',speaker:'الراوي',setting:'performance',performer:'sara',text:'عادت مريم إلى مقعدها، وتقدّمت سارة لتتسلّم ورقتها من هادي.',prompt:'المعلم: انتقل إلى ورقة سارة وأفسح وقتًا للتجربة.'},
  {title:'ورقة سارة: القصة',session:10,phase:'نطبّق',speaker:'سارة',setting:'paper',performer:'sara',text:'لنقرأ مع سارة وننتبه إلى السؤال.',paperLines:['أُحِبُّ الْقِصَصَ.','هَلْ نَقْرَأُ قِصَّةً مَعًا؟','يَا لَهَا مِنْ قِصَّةٍ جَمِيلَةٍ!'],prompt:'المعلم: نمذج الجمل، ثم ادعُ الأطفال للقراءة. ما الكلمة الأبرز في السؤال؟ استمع إلى محاولاتهم.'},
  {title:'دور ليلى على المسرح',session:10,phase:'نطبّق',speaker:'الراوي',setting:'performance',performer:'laila',text:'عادت سارة إلى مقعدها، وصعدت ليلى لتتسلّم ورقتها من هادي.',prompt:'المعلم: افتح ورقة ليلى ودع الأطفال يلاحظون المعنى قبل القراءة.'},
  {title:'ورقة ليلى: الزهرة',session:10,phase:'نطبّق',speaker:'ليلى',setting:'paper',performer:'laila',text:'لنقرأ مع ليلى ونتوقف بين الأفكار.',paperLines:['أَعْتَنِي بِزَهْرَتِي.','أَسْقِيهَا كُلَّ صَبَاحٍ.','مَا أَجْمَلَ أَوْرَاقَهَا!'],prompt:'المعلم: اقرأ أولًا، ثم اقرأ مع الأطفال. شجّع وقفة مريحة بعد كل فكرة وإعجابًا لطيفًا في الأخيرة.'},
  {title:'دور زميلة ليلى',session:10,phase:'نطبّق',speaker:'الراوي',setting:'performance',performer:'friend',text:'عادت ليلى إلى مقعدها، وتقدّمت زميلتها لتتسلّم ورقتها من هادي.',prompt:'المعلم: انتقل إلى الورقة وأعطِ الأطفال وقتًا للقراءة والتجربة.'},
  {title:'ورقة زميلة ليلى: الحديقة',session:10,phase:'نطبّق',speaker:'زميلة ليلى',setting:'paper',performer:'friend',text:'لنقرأ مع زميلة ليلى ونعبر عن الفرح.',paperLines:['أُحِبُّ حَدِيقَةَ الْحَيِّ.','هَلْ نَلْعَبُ قُرْبَ الْأَشْجَارِ؟','يَا لَهَا مِنْ نُزْهَةٍ مُتْعَةٍ!'],prompt:'المعلم: مثّل الخبر والسؤال والفرح، ثم ادعُ طفلين لتبادل القراءة، دون إلزام بالحفظ.'},
  {title:'ما تعلّمناه في القراءة',session:10,phase:'نراجع',speaker:'هادي، الممثل',setting:'stage',actor:'actor-calm',coach:'coach-hadi',audience:'audience',text:'أحسنتنّ! قرأنا لنفهم ويَفهمنا مَن يسمعنا: وقفنا عند العلامات، ولوّنّا نغمة صوتنا، وميّزنا أصوات الشخصيات.',prompt:'المعلم: اسأل الأطفال: ما الذي جعل القراءة مفهومة وممتعة اليوم؟ واحتفِ بمحاولاتهم.'},

  // ───────── المحور 6: الصوت الواضح (هل يصل صوتي واضحًا ومريحًا من غير صراخ؟) ─────────
  // الحصة 11: وضوح الصوت والنفَس الهادئ والسرعة المريحة
  {title:'كيف يصل صوتي؟',session:11,phase:'نلاحظ',speaker:'زميلة ليلى',setting:'stage',actor:'actor-calm',coach:'coach-listen',audience:'audience-friend-response',text:'في لقائنا الجديد أتساءل: أحيانًا يكون صوتي خافتًا أو أسرع في الكلام؛ فكيف يصل صوتي واضحًا من غير صراخ ولا تسرّع؟',prompt:'المعلم: افتح النقاش حول السؤال البسيط: كيف نُسمع الآخرين بصوتنا الطبيعي المريح؟'},
  {title:'همس أم صراخ أم وضوح؟',session:11,phase:'نلاحظ',speaker:'نبيل، الممثل',setting:'stage',actor:'actor-project',coach:'coach-listen',audience:'audience',text:'استمعن إلى ثلاث طرق لقول الجملة نفسها: همس خافت، ثم صراخ متعب، ثم صوت طبيعي واضح.',example:'يسعدني أن أتحدث إليكم اليوم.',prompt:'المعلم: مثّل الهمس غير المسموع، ثم نبرة مشدودة قصيرة دون إيذاء الحلق، ثم صوتًا طبيعيًا واضحًا. أيّها أريح وأوضح؟'},
  {title:'من أين يبدأ صوتي؟',session:11,phase:'نفهم',speaker:'هادي، الممثل',setting:'voice',voicePose:'explaining',voicePart:'air',text:'لنقترب لنرى كيف يخرج صوتنا. عندما نتكلم، يخرج الهواء من الرئتين ويمرّ نحو الحنجرة.',prompt:'المعلم: أشر إلى الرئتين ثم اتبع السهم إلى الحنجرة. تنفّس بشكل طبيعي دون حبس النفس.'},
  {title:'الحنجرة والصوت',session:11,phase:'نفهم',speaker:'هادي، الممثل',setting:'voice',voicePose:'throat',voicePart:'folds',text:'في الحنجرة وتران صوتيّان صغيران. عندما نقول صوتًا مثل «ممم»، يمرّ الهواء فيهتزّان بلطف ويخرج الصوت.',prompt:'المعلم: أشر إلى الرسم المبسّط للأوتار الصوتية. قل «ممم» بلطف، ثم ادعُ الأطفال لتجربته.'},
  {title:'هل نشعر بالاهتزاز؟',session:11,phase:'نتدرّب',speaker:'هادي، الممثل',setting:'voice',voicePose:'throat',voicePart:'folds',text:'يمكننا أن نضع أصابعنا بخفة على مقدمة الرقبة ونقول «ممم» بصوت مريح لنشعر بهذا الاهتزاز اللطيف.',prompt:'المعلم: التجربة اختيارية؛ المس الرقبة برفق دون ضغط، وتوقّف إذا شعر أحد بعدم ارتياح.'},
  {title:'من الصوت إلى الكلمات',session:11,phase:'نفهم',speaker:'هادي، الممثل',setting:'voice',voicePose:'explaining',voicePart:'mouth',text:'بعد ذلك يساعدنا الفم واللسان والشفتان على نطق الحروف والكلمات بوضوح ليسمعها الآخرون.',prompt:'المعلم: قل «ما» و«مو» ببطء ووضوح، وادعُ الأطفال إلى ملاحظة حركة الشفتين وتجربتها.'},
  {title:'نَفَسٌ هادئٌ ومريح',session:11,phase:'نتدرّب',speaker:'هادي، الممثل',setting:'stage',actor:'actor-calm',coach:'coach-breathing',audience:'audience',text:'ليصل صوتي دون صراخ، أتنفّس بهدوء فيتّسع بطني قليلًا ويرتاح كتفاي، ثم أتكلم مع خروج الهواء.',example:'أنا مستعدٌّ للحديث بصوتٍ واضحٍ ومريح.',prompt:'المعلم: دع الأطفال يضعون يدًا خفيفة على البطن مع إرخاء الكتفين، يأخذون شهيقًا هادئًا ثم ينطقون الجملة براحة.'},
  {title:'صوتٌ مريحٌ بلا صراخ',session:11,phase:'نفهم',speaker:'هادي، الممثل',setting:'stage',actor:'actor-project',coach:'coach-breathing',audience:'audience',text:'قد يكون الصوت رفيعًا أو غليظًا، أمّا قوّة الصوت فهي أن يسمعنا مَن أمامنا بوضوح؛ ونصل إليها بالنفَس الهادئ لا بالصراخ.',prompt:'المعلم: وضّح عمليًا الفرق بين الصوت المريح الواضح والصراخ المتعب الذي يزعج المستمع.'},
  {title:'قوّة صوتي على قدر المسافة',session:11,phase:'نتدرّب',speaker:'نبيل، الممثل',setting:'stage',actor:'actor-project',coach:'coach-hadi',audience:'audience',text:'أضبط قوّة صوتي بحسب المسافة: صوت هادئ لزميلي بجانبي، وأوضح لمجموعتي، ومسموع للصفّ كله من غير صراخ.',example:'صباح الخير، هذه فكرتي اليوم.',prompt:'المعلم: جرّب مع الأطفال المستويات الثلاثة: لزميل مجاور، لطاولة المجموعة، ثم للصف كله بصوت طبيعي مريح.'},
  {title:'أتحكّم في سرعتي',session:11,phase:'نتدرّب',speaker:'مريم',setting:'stage',actor:'actor-calm',coach:'coach-pause',audience:'audience-response',text:'عندما أتسرّع تختفي بعض الحروف، وعندما أتمهّل تخرج كلماتي واضحة ويفهمني الجميع بسهولة.',example:'أقرأُ كلَّ كلمةٍ بوضوحٍ وهدوء.',prompt:'المعلم: قل الجملة مرة بتسرّع ومرة بسرعة مريحة، ثم ادعُ الأطفال لتجربة السرعة المريحة.'},
  {title:'صوتي واضح ومسموع',session:11,phase:'نطبّق',speaker:'هادي، الممثل',setting:'stage',actor:'actor-project',coach:'coach-breathing',audience:'audience',text:'تتدرّب كل واحدة الآن على قول جملة قصيرة بنفَسٍ هادئ، وصوتٍ واضح يصل للمجموعة، وسرعةٍ مريحة.',prompt:'المعلم: ادعُ الأطفال واحدًا بعد آخر لقول جملة قصيرة، وأثنِ على الوضوح وعدم الصراخ أو التسرع.'},

  // الحصة 12: تلوين الصوت والوقفات ومناسبة الموقف
  {title:'صوتٌ كالآلة أم صوتٌ حيّ؟',session:12,phase:'نلاحظ',speaker:'نبيل، الممثل',setting:'stage',actor:'actor-monotone',coach:'coach-listen',audience:'audience',text:'في لقائنا الأخير في المسرح، استمعن إلى الخبر المفرح حين أقوله بصوتٍ واحدٍ مملّ كالآلة، ثمّ بصوتٍ حيٍّ دافئ.',example:'نجح معرض صفّنا اليوم… وشارك فيه الجميع!',prompt:'المعلم: قل المثال أولًا بصوتٍ واحدٍ كالآلة، ثم أعده بصوتٍ دافئ ووقفة قصيرة قبل الجزء الثاني.'},
  {title:'لماذا نلوّن صوتنا؟',session:12,phase:'نلاحظ',speaker:'سارة',setting:'stage',actor:'actor-wonder',coach:'coach-hadi',audience:'audience-sara-response',text:'الصوت الواحد طوال الكلام يجعل المستمع يملّ، أمّا تلوين الصوت فيجعل الفكرة حيّة وممتعة.',prompt:'المعلم: اسأل الأطفال: في أي المرتين شعرتم بفرحة المعرض أكثر ولماذا؟'},
  {title:'الصمت والوقفة للتعبير',session:12,phase:'نفهم',speaker:'هادي، الممثل',setting:'stage',actor:'actor-calm',coach:'coach-pause',audience:'audience',text:'التوقّف القصير أثناء الحديث ليس نسيانًا؛ أقف لحظة قبل الكلمة المهمة لأشدّ الانتباه، وبعدها ليفكّر مَن يسمعني.',example:'أجمل ما في التعاون… أن ينجح الجميع معًا.',prompt:'المعلم: توقّف ثانية هادئة عند النقاط الثلاث مع نظر لطيف للجمهور، ثم أكمل الجملة بهدوء واثق.'},
  {title:'صوتي يناسب الموقف',session:12,phase:'نفهم',speaker:'هادي، الممثل',setting:'stage',actor:'actor-nabil',coach:'coach-hadi',audience:'audience',text:'أختار نبرة صوت تناسب الموقف: نبرة دافئة لطيفة للاعتذار أو المواساة، وفَرِحة للترحيب، وهادئة واضحة للشرح.',prompt:'المعلم: ناقش مع الأطفال كيف يتغير الصوت بين غرفة مريض، واستقبال ضيف، وشرح فكرة في الصف.'},
  {title:'ثلاثة مواقف مختلفة',session:12,phase:'نتدرّب',speaker:'نبيل، الممثل',setting:'stage',actor:'actor-wonder',coach:'coach-listen',audience:'audience',text:'لنجرّب معًا تغيير نغمة صوتنا بحسب الموقف من دون مبالغة ولا صراخ.',example:'لا تقلق، سأساعدك. / أهلًا بكم في مدرستنا!',prompt:'المعلم: نمذج المواساة بلطف والترحيب بحماسة لطيفة، ثم دع الأطفال يجربون الموقفين.'},
  {title:'أختار موضوعي',session:12,phase:'نطبّق',speaker:'مريم',setting:'stage',actor:'actor-calm',coach:'coach-listen',audience:'audience-response',text:'أختار الرسم لأنه شيء أعرفه وأحبه، وسأتحدث عنه بكلماتي لا من ورقة.',prompt:'المعلم: اقترح هواية أو قصة أو مكانًا يعرفه الطفل، واترك له حرية الاختيار.'},
  {title:'أجمع أفكاري',session:12,phase:'نطبّق',speaker:'هادي، الممثل',setting:'stage',actor:'actor-calm',coach:'coach-hadi',audience:'audience',text:'قبل الكلام أسأل نفسي: ما موضوعي؟ لماذا أحبه؟ وأين سأتوقّف وقفةً لطيفة؟',prompt:'المعلم: ساعد الأطفال شفهيًا على اختيار سبب وتفصيل أو تفصيلين؛ لا حاجة للكتابة.'},
  {title:'أرتّب كلامي بوقفات لطيفة',session:12,phase:'نطبّق',speaker:'مريم',setting:'stage',actor:'actor-calm',coach:'coach-pause',audience:'audience-response',text:'أبدأ بموضوعي، وأقف وقفة قصيرة بين أفكاري، وأجعل صوتي يعبّر عن سعادتي بما أحب.',example:'أحب الرسم… أرسم الزهور بعد المدرسة، وأشعر بالسعادة عندما أرى ألوانها.',prompt:'المعلم: اقرأ المثال مع الوقفة وتلوين الصوت، وذكّر الأطفال أن يتحدثوا بطريقتهم دون حفظ.'},
  {title:'مريم تتحدث بلا ورقة',session:12,phase:'نطبّق',speaker:'مريم',setting:'performance',performer:'maryam-speaking',text:'وقفت مريم على المسرح من غير ورقة، وتحدثت إلى صديقاتها بصوت واضح ووقفات هادئة ونبرة حيّة.',prompt:'المعلم: لاحظ مع الأطفال وقفة مريم الواثقة ويديها الحرتين من دون ورقة.'},
  {title:'أقدّم موضوعي',session:12,phase:'نطبّق',speaker:'هادي، الممثل',setting:'stage',actor:'actor-project',coach:'coach-hadi',audience:'audience',text:'الآن دوركم: نتحدث بنفَسٍ مريح وصوتٍ واضح يصل للجميع، من غير صراخ ولا تسرّع ولا صوتٍ واحدٍ مملّ.',prompt:'المعلم: ادعُ الأطفال للمشاركة فرديًا أو مع زميل، ويمكن للمتردد أن يشارك بجملة واحدة أولًا.'},
  {title:'نستمع ونشجّع',session:12,phase:'نطبّق',speaker:'سارة',setting:'stage',actor:'actor-calm',coach:'coach-listen',audience:'audience-sara-response',text:'استمعنا إلى كل متحدث وشجّعنا وضوح الصوت والوقفات الهادئة ومناسبة الصوت للموقف.',prompt:'المعلم: قدّم ملاحظة محددة ولطيفة، مثل: «أعجبتني وقفتك الهادئة ووضوح صوتك بلا صراخ».'},
  {title:'نجرب مرة أخرى',session:12,phase:'نطبّق',speaker:'نبيل، الممثل',setting:'stage',actor:'actor-nabil',coach:'coach-listen',audience:'audience',text:'يمكنني إعادة جملة واحدة بعد أن أسمع ملاحظة مفيدة. التعلّم يحتاج إلى تجربة ووقت.',prompt:'المعلم: نمذج التحسين إن لزم، ودع الطفل يعيد المحاولة دون ضغط أو مقارنة بزملائه.'},
  {title:'ماذا تعلّمنا؟',session:12,phase:'نراجع',speaker:'هادي، الممثل',setting:'stage',actor:'actor-calm',coach:'coach-hadi',audience:'audience',text:'تعلّمنا أن نقرأ لنفهم ويَفهمنا مَن يسمعنا، وأن نلوّن صوتنا ونقف بهدوء ليصل كلامنا واضحًا وممتعًا بلا صراخ.',prompt:'المعلم: راجع ما تعلّمناه بمثال قصير للقراءة المعبّرة وآخر للحديث بصوت واضح ومريح.'},
  {title:'صوتي يعبّر',session:12,phase:'نراجع',speaker:'سارة',setting:'stage',actor:'actor-wonder',coach:'coach-hadi',audience:'audience-sara-response',text:'أصبحنا نقرأ بفهم وتعبير، ونتحدث بصوت واضح ونبرة حيّة تناسب كل موقف. شكرًا لكما!',prompt:'المعلم: احتفِ بالمحاولات، ويمكن تقسيم لقاءات المسرح أو مراجعة أي حصة منها لاحقًا.',finale:true},
];
