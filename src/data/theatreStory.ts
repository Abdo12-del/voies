export type TheatreScene = {
  title: string;
  speaker: string;
  text: string;
  setting: 'classroom' | 'library' | 'outside' | 'doorway' | 'foyer' | 'auditorium' | 'stage';
  actor?: 'actor-nabil' | 'actor-calm' | 'actor-question' | 'actor-wonder';
  coach?: 'coach-hadi' | 'coach-listen';
  audience?: 'audience' | 'audience-response' | 'audience-sara-response';
  prompt?: string;
  finale?: boolean;
};

// The examples are performed by the classroom teacher, not by a simulated audio player.
export const THEATRE_STORY: readonly TheatreScene[] = [
  {title:'أفكارنا جاهزة',speaker:'مريم',setting:'classroom',text:'ساعدتنا الأسئلة على جمع أفكارنا. أريد الآن أن أتحدث عنها بطريقة تجعل من يستمع إليّ يستمتع بكلامي.'},
  {title:'نقرأ ونستمع',speaker:'المعلمة',setting:'classroom',text:'القراءة والاستماع إلى من يقرأ بتعبير يساعداننا على ملاحظة طريقة الأداء. جرّبن قراءة قصة تحببنها بصوت واضح.'},
  {title:'سؤال في المكتبة',speaker:'سارة',setting:'library',text:'جمعنا أفكارنا وقرأنا معًا، لكن كيف نستخدم أصواتنا حتى تعبّر عن كلامنا؟'},
  {title:'فكرة الأستاذ',speaker:'أستاذ المطالعة',setting:'library',text:'هناك شيء اسمه التنغيم: تتغيّر درجة الصوت أثناء الكلام. لنتعرّف إليه عند ممثلين في المسرح!'},
  {title:'زيارة المسرح',speaker:'الراوي',setting:'outside',text:'وصلت الفتيات إلى المسرح، وتوقّفن أمام واجهته الجميلة قبل الدخول.'},
  {title:'عند المدخل',speaker:'مريم',setting:'doorway',text:'انظرن إلى هذا المدخل الجميل! هيا ندخل معًا لنكتشف المسرح.'},
  {title:'في بهو المسرح',speaker:'سارة',setting:'foyer',text:'وصلنا إلى البهو. أرى باب القاعة مفتوحًا، وأستطيع رؤية الستارة الحمراء في الداخل!'},
  {title:'ندخل القاعة',speaker:'الراوي',setting:'auditorium',audience:'audience',text:'دخلت الفتيات قاعة المسرح وجلسن معًا في انتظار لقاء الممثلين.'},
  {title:'صوت له ألوان',speaker:'نبيل، الممثل',setting:'stage',actor:'actor-nabil',coach:'coach-listen',audience:'audience',text:'أهلًا بكن! أحب تغيير طريقة صوتي لأعبّر عن الشخصيات والمواقف. هيا نستمع ونلاحظ الفرق.'},
  {title:'الجملة الأولى',speaker:'نبيل، الممثل',setting:'stage',actor:'actor-calm',coach:'coach-listen',audience:'audience',text:'وصلتِ اليوم. أقولها كأنني أخبرك بما حدث.',prompt:'المعلم: قل الجملة بصوت خبري هادئ.'},
  {title:'الجملة نفسها بسؤال',speaker:'نبيل، الممثل',setting:'stage',actor:'actor-question',coach:'coach-listen',audience:'audience',text:'وصلتِ اليوم؟ أقول الكلمات نفسها، لكنني أسأل هذه المرة.',prompt:'المعلم: أدِّ الجملة كسؤال، ثم اسأل: ماذا لاحظتم؟'},
  {title:'نلاحظ الفرق',speaker:'مريم',setting:'stage',actor:'actor-calm',coach:'coach-hadi',audience:'audience-response',text:'الكلمات متشابهة، لكن طريقة الصوت ساعدتني على فهم أن الأولى خبر والثانية سؤال.'},
  {title:'ما التنغيم؟',speaker:'هادي، الممثل',setting:'stage',actor:'actor-calm',coach:'coach-hadi',audience:'audience',text:'التنغيم هو تغيّر درجة صوتنا صعودًا وهبوطًا أثناء الكلام. درجة الصوت تعني حِدّته أو غِلَظه، وليست الصراخ أو ارتفاع شدته.'},
  {title:'نجرّب الخبر',speaker:'هادي، الممثل',setting:'stage',actor:'actor-calm',coach:'coach-hadi',audience:'audience',text:'أحب الرسم. هذه جملة أخبر بها عن نفسي. نقولها بوضوح وبصوت مريح.',prompt:'المعلم: قدّم نموذجًا، ثم ادعُ من يرغب لتجربته.'},
  {title:'نجرّب السؤال',speaker:'نبيل، الممثل',setting:'stage',actor:'actor-question',coach:'coach-listen',audience:'audience',text:'هل تحبين الرسم؟ أنصتن إلى طريقة صوتي وأنا أسأل.',prompt:'المعلم: أدِّ السؤال وادعُ الأطفال إلى تجربته بطريقتهم.'},
  {title:'نعبّر عن الدهشة',speaker:'نبيل، الممثل',setting:'stage',actor:'actor-wonder',coach:'coach-listen',audience:'audience',text:'ما أجمل هذه اللوحة! يمكن لصوتي أن يُظهر دهشتي وإعجابي من دون صراخ.',prompt:'المعلم: مثّل الدهشة بلطف ودع الأطفال يجرّبون.'},
  {title:'وقفة صغيرة',speaker:'هادي، الممثل',setting:'stage',actor:'actor-calm',coach:'coach-hadi',audience:'audience',text:'يساعدنا الوقف أيضًا على توضيح المعنى. نقف قليلًا بين الأفكار، ثم نكمل براحة. الوقف يساعد الأداء، لكنه ليس هو التنغيم نفسه.',prompt:'المعلم: اقرأ «أحب الرسم. أرسم الأشجار والزهور.» مع وقفة بين الفكرتين.'},
  {title:'حوار قصير',speaker:'نبيل وهادي',setting:'stage',actor:'actor-question',coach:'coach-hadi',audience:'audience',text:'نبيل: هل تحب الحديقة؟ هادي: نعم، أحب أشجارها. نبيل: ما أجملها!',prompt:'المعلم: مثّل الأدوار، ثم ادعُ طفلين لقراءتها أو قولها دون إلزام بالحفظ.'},
  {title:'موضوع يخصني',speaker:'مريم',setting:'stage',actor:'actor-calm',coach:'coach-listen',audience:'audience-response',text:'أختار الرسم لأنه هوايتي وأعرفه جيدًا. أرسم الأشجار والزهور بعد المدرسة، وأشعر بالسعادة عندما أرسم!',prompt:'المعلم: ساعد كل طفل على اختيار موضوع يعرفه ويحبه، وذكر سبب اختياره وتفصيلين عنه.'},
  {title:'نتحدث بطريقتنا',speaker:'هادي، الممثل',setting:'stage',actor:'actor-nabil',coach:'coach-hadi',audience:'audience',text:'رتّبوا أفكاركم، ثم تحدثوا عنها بأصوات واضحة ومريحة. يمكنكم الوقوف قليلًا وتغيير نغمة الصوت بما يناسب المعنى.',prompt:'المعلم: استمع وشجّع كل محاولة، وقدّم ملاحظة لطيفة واحدة.'},
  {title:'صوتي يعبّر',speaker:'سارة',setting:'stage',actor:'actor-wonder',coach:'coach-hadi',audience:'audience-sara-response',text:'الآن أستطيع أن أختار ما أحب وأرتّب أفكاري، وأجرّب صوتي لأعبّر عنها. شكرًا لكما!',finale:true},
];
