export type LibraryPhase = 'classroom' | 'arrival' | 'seated' | 'joining' | 'together' | 'walk' | 'notice' | 'teach';
export interface LibraryScene {
  title: string;
  speaker: string;
  text: string;
  phase: LibraryPhase;
  maryam?: 'listen' | 'worried' | 'writing';
  sara?: 'listen' | 'speaking' | 'writing';
  laila?: 'listen' | 'writing';
  friend?: 'listen' | 'writing';
  teacher?: 'ask' | 'listen' | 'explain' | 'notes' | 'second-welcome' | 'second-explain' | 'third-reading';
  seating?: 'second-two' | 'second-welcome' | 'second-sara' | 'second-friend' | 'second-laila' | 'third-book' | 'third-sara' | 'third-friend' | 'third-laila';
  question?: string;
  notes?: readonly string[];
  prompt?: string;
  finale?: boolean;
}

// The teacher controls the presentation. The written notes illustrate the girls’ ideas.
export const LIBRARY_STORY: readonly LibraryScene[] = [
  {title:'واجب عن هواياتي',speaker:'المعلمة',phase:'classroom',text:'في حصتنا القادمة، سيخبرنا كل واحد منكم عن هواية يحبّها. فكّروا فيما تريدون مشاركته.'},
  {title:'إلى المكتبة',speaker:'الراوي',phase:'arrival',text:'بعد المدرسة، دخلت مريم وسارة المكتبة لتفكّرا في الواجب معًا.'},
  {title:'نجلس ونفكّر',speaker:'سارة',phase:'seated',sara:'speaking',text:'لنجلس حول هذه الطاولة ونفكّر في هواياتنا. المكتبة مكان هادئ يساعدنا.'},
  {title:'من أين أبدأ؟',speaker:'مريم',phase:'seated',maryam:'worried',text:'عرفتُ نفسي أمام الصف، وذكرتُ أنني أحب الرسم. لكن ماذا أقول عنه الآن؟ لا أعرف من أين أبدأ!'},
  {title:'لست وحدك',speaker:'سارة',phase:'seated',maryam:'worried',sara:'speaking',text:'وأنا أيضًا أعرف هوايتي، لكنني أحتار عندما أحاول أن أتحدث عنها أكثر.'},
  {title:'زائرتان جديدتان',speaker:'الراوي',phase:'joining',maryam:'worried',text:'وصلت ليلى، أخت مريم الكبرى، مع زميلتها إلى المكتبة، واقتربتا من الفتاتين عند الطاولة.'},
  {title:'الحيرة تجمعنا',speaker:'ليلى',phase:'together',maryam:'worried',text:'حدث لي هذا أيضًا! أحيانًا أعرف ما أحب، لكنني لا أعرف أي التفاصيل أذكر.'},
  {title:'الأستاذ يتجوّل',speaker:'الراوي',phase:'walk',maryam:'worried',text:'كان أستاذ المطالعة يتمشّى في المكتبة كعادته، فلاحظ الفتيات من بعيد.'},
  {title:'يلاحظ حيرتهن',speaker:'الراوي',phase:'notice',maryam:'worried',text:'توقّف الأستاذ واستمع إليهن، ثم اقترب ليساعدهن، وبقي واقفًا بجانبهن.'},
  {title:'طريقة الأسئلة',speaker:'الأستاذ',phase:'teach',teacher:'explain',text:'يمكن للأسئلة أن تساعدنا على إيجاد الأفكار. لنبدأ بسؤال واحد، ونكتب أو نرسم كلمات تذكّرنا بالإجابة.'},
  {title:'ما هوايتك؟',speaker:'الأستاذ',phase:'teach',teacher:'ask',question:'ما الهواية التي تحبينها؟',text:'اختاري شيئًا تستمتعين به.'},
  {title:'أكتب هوايتي',speaker:'مريم',phase:'teach',teacher:'listen',maryam:'writing',notes:['الرسم'],text:'هوايتي الرسم. سأكتب كلمة «الرسم» حتى أتذكر فكرتي.'},
  {title:'متى تمارسينها؟',speaker:'الأستاذ',phase:'teach',teacher:'ask',question:'متى تحبين ممارستها؟',notes:['الرسم'],text:'لا توجد إجابة واحدة صحيحة؛ اختاري ما يناسبك.'},
  {title:'أضيف وقتًا',speaker:'مريم',phase:'teach',teacher:'listen',maryam:'writing',notes:['الرسم','بعد المدرسة'],text:'أرسم بعد المدرسة. سأضيف: «بعد المدرسة».'},
  {title:'ماذا تفعلين فيها؟',speaker:'الأستاذ',phase:'teach',teacher:'ask',question:'ماذا تفعلين عندما تمارسين هوايتك؟',notes:['الرسم','بعد المدرسة'],text:'اذكري تفصيلًا صغيرًا عن هوايتك.'},
  {title:'تفصيل عن الرسم',speaker:'مريم',phase:'teach',teacher:'listen',maryam:'writing',notes:['الرسم','بعد المدرسة','أرسم الطبيعة'],text:'أحب أن أرسم الأشجار والزهور. سأكتب: «أرسم الطبيعة».'},
  {title:'لماذا تحبينها؟',speaker:'الأستاذ',phase:'teach',teacher:'ask',question:'لماذا تحبين هذه الهواية، أو كيف تشعرين؟',notes:['الرسم','بعد المدرسة','أرسم الطبيعة'],text:'فكّري في السبب أو الشعور الذي تمنحك إيّاه.'},
  {title:'أضيف شعوري',speaker:'مريم',phase:'teach',teacher:'listen',maryam:'writing',notes:['الرسم','بعد المدرسة','أرسم الطبيعة','أشعر بالسعادة'],text:'أحب الرسم لأنه يجعلني سعيدة. الآن لديّ أفكار أكثر!'},
  {title:'لكلّ واحدة أفكارها',speaker:'سارة',phase:'teach',teacher:'listen',sara:'writing',laila:'writing',friend:'writing',text:'سأجيب عن الأسئلة بكلماتي عن هوايتي. وليلى وزميلتها تكتبان إجاباتهما أيضًا.'},
  {title:'أرتّب وأتحدث',speaker:'الأستاذ',phase:'teach',teacher:'notes',notes:['الرسم','بعد المدرسة','أرسم الطبيعة','أشعر بالسعادة'],text:'ابدئي باسم الهواية، ثم اختاري تفاصيل عنها، واختمي بما تحبينه فيها. لا تحتاجين إلى حفظ الكلمات حرفيًا.'},
  {title:'فقرة مريم',speaker:'مريم',phase:'teach',teacher:'listen',notes:['الرسم','بعد المدرسة','أرسم الطبيعة','أشعر بالسعادة'],text:'هوايتي الرسم. أحب أن أرسم بعد المدرسة، وأرسم الأشجار والزهور. أشعر بالسعادة عندما أرسم!'},
  {title:'من الأفكار إلى الكلام',speaker:'الأستاذ',phase:'teach',teacher:'notes',text:'يمكن لكل واحدة أن ترتّب أفكارها، وتبدأ بهوايتها، ثم تضيف التفاصيل التي تحبها وتتحدث بطريقتها.'},
  {title:'أتحدث لمن يستمع',speaker:'الأستاذ',phase:'teach',teacher:'explain',text:'عندما تتحدث، وجّه نظرك بلطف نحو من يستمع إليك، ثم نحو آخر إن أحببت. يمكنك أيضًا النظر قريبًا من الوجوه إذا كان ذلك أريح لك.'},
  {title:'الأسئلة تساعدنا',speaker:'مريم',phase:'teach',teacher:'listen',text:'الآن أعرف كيف أبدأ! ساعدتني الأسئلة على جمع أفكاري، وسأتحدث عنها بطريقتي.'},
  {title:'موعد جديد',speaker:'الأستاذ',phase:'teach',teacher:'ask',text:'ما رأيكن أن نلتقي هنا غدًا في الوقت نفسه؟ سنجرّب الأسئلة مع موضوع مختلف.'},
  {title:'إلى الغد',speaker:'سارة',phase:'teach',teacher:'listen',text:'فكرة جميلة! سنعود غدًا إلى المكتبة ونجلس معًا.'},
  {title:'في اليوم التالي',speaker:'الراوي',phase:'arrival',text:'في اليوم التالي، وصلت مريم وسارة إلى المكتبة في الوقت المتفق عليه.'},
  {title:'نعود إلى الطاولة',speaker:'سارة',phase:'seated',seating:'second-two',sara:'speaking',text:'هيا نجلس في مكاننا وننتظر ليلى وزميلتها.'},
  {title:'تصل الصديقتان',speaker:'الراوي',phase:'joining',seating:'second-two',text:'وصلت ليلى مع زميلتها، واقتربتا من الطاولة لتحيّا مريم وسارة.'},
  {title:'نجتمع مجددًا',speaker:'الراوي',phase:'together',seating:'second-welcome',text:'جلست الفتيات الأربع حول الطاولة، واستعددن للقاء الأستاذ من جديد.'},
  {title:'موضوع مختلف',speaker:'الأستاذ',phase:'teach',teacher:'second-welcome',text:'أهلًا بكن من جديد. اليوم سنتحدث عن مكان نحبه. تساعدنا الأسئلة على جمع التفاصيل كما فعلنا مع الهواية.'},
  {title:'نختار مكانًا',speaker:'الأستاذ',phase:'teach',teacher:'second-explain',question:'ما المكان الذي تحبينه؟',text:'لنبدأ باسم المكان.'},
  {title:'حديقة الحي',speaker:'مريم',phase:'teach',teacher:'listen',maryam:'writing',notes:['حديقة الحي'],text:'أحب حديقة الحي. سأكتب اسمها حتى أتذكّر المكان.'},
  {title:'أين يقع المكان؟',speaker:'الأستاذ',phase:'teach',teacher:'second-explain',question:'أين يقع هذا المكان؟',text:'يمكننا إضافة مكانه.'},
  {title:'قرب بيوتنا',speaker:'مريم',phase:'teach',teacher:'listen',maryam:'writing',notes:['حديقة الحي','قرب بيوتنا'],text:'تقع حديقة الحي قرب بيوتنا، ونذهب إليها مع عائلاتنا.'},
  {title:'ماذا نفعل هناك؟',speaker:'الأستاذ',phase:'teach',teacher:'second-explain',question:'ماذا تحبين أن تفعلي هناك؟',text:'لنضف شيئًا نفعله في المكان.'},
  {title:'في الحديقة',speaker:'سارة',phase:'teach',teacher:'listen',seating:'second-sara',notes:['حديقة الحي','قرب بيوتنا','القراءة واللعب'],text:'أحب قراءة القصص في الحديقة. وتحب مريم وليلى اللعب فيها أيضًا.'},
  {title:'لماذا نحب المكان؟',speaker:'الأستاذ',phase:'teach',teacher:'second-explain',question:'لماذا تحبين هذا المكان؟',text:'يمكننا ذكر سبب أو شعور.'},
  {title:'شعور جميل',speaker:'زميلة ليلى',phase:'teach',teacher:'listen',seating:'second-friend',notes:['حديقة الحي','قرب بيوتنا','القراءة واللعب','الهدوء والسعادة'],text:'أحب الحديقة لأن أشجارها جميلة، وأشعر فيها بالهدوء والسعادة.'},
  {title:'نتحدث عن المكان',speaker:'ليلى',phase:'teach',teacher:'listen',seating:'second-laila',notes:['حديقة الحي','قرب بيوتنا','القراءة واللعب','الهدوء والسعادة'],text:'نحب حديقة الحي القريبة من بيوتنا. نقرأ ونلعب فيها، ونشعر بالسعادة بين أشجارها.'},
  {title:'الأسئلة تفتح الأفكار',speaker:'الأستاذ',phase:'teach',teacher:'second-explain',text:'أحسنتن! استخدمنا الأسئلة مع موضوع جديد، ورتّبت كل واحدة أفكارها. لنلتقِ مرة أخرى مع قصة جديدة.'},
  // اللقاء الثالث: كلمات في سياق، ثم فهمها واستعمالها في سياقات جديدة.
  {title:'لقاء جديد في المكتبة',speaker:'الراوي',phase:'teach',teacher:'second-welcome',seating:'third-book',text:'في لقاء جديد، جلست الفتيات حول طاولتهن. وضع الأستاذ قصة مصوّرة أمامهن.'},
  {title:'كلمات تساعدنا',speaker:'مريم',phase:'teach',teacher:'listen',seating:'third-book',text:'لديّ أفكار عن الحديقة، لكنني أريد كلمات تصف ما أراه وما أشعر به.'},
  {title:'نستمع إلى القصة',speaker:'الأستاذ',phase:'teach',teacher:'third-reading',seating:'third-book',text:'سأقرأ قصة قصيرة. لنستمع إلى الكلمات، ثم نتحدث عن معناها.',prompt:'المعلم: اقرأ القصة حيًّا، ودع الأطفال يستمعون.'},
  {title:'صباح في الحديقة',speaker:'الأستاذ',phase:'teach',teacher:'third-reading',seating:'third-book',text:'صباحًا، ذهبت سلمى إلى حديقة هادئة. جلست قرب الأشجار، وشعرت بالاطمئنان.',prompt:'المعلم: اقرأ مرة ثانية بتمهّل.'},
  {title:'كلمة لفتت انتباهي',speaker:'مريم',phase:'teach',teacher:'listen',seating:'third-book',text:'سمعت كلمة «هادئة». ماذا تعني في القصة؟'},
  {title:'كيف كانت الحديقة؟',speaker:'الأستاذ',phase:'teach',teacher:'second-explain',question:'ما معنى «هادئة» في القصة؟',text:'استمعوا إلى إجابات بعضكم.'},
  {title:'نفهم كلمة هادئة',speaker:'الأستاذ',phase:'teach',teacher:'second-explain',seating:'third-book',text:'كانت الحديقة هادئة: ليس فيها ضجيج كثير. نستطيع أن نقول أيضًا: المكتبة هادئة.',prompt:'المعلم: اطلب مثالًا آخر، واقبل المساعدة.'},
  {title:'هادئة في مكان آخر',speaker:'سارة',phase:'teach',teacher:'listen',seating:'third-sara',text:'أحب القراءة في غرفة هادئة، حيث أستطيع أن أركّز.',prompt:'المعلم: أين تجدون مكانًا هادئًا؟'},
  {title:'كيف شعرت سلمى؟',speaker:'الأستاذ',phase:'teach',teacher:'second-explain',question:'كيف شعرت سلمى قرب الأشجار؟',text:'نتذكر ما سمعناه في القصة.'},
  {title:'شعور الاطمئنان',speaker:'ليلى',phase:'teach',teacher:'listen',seating:'third-laila',text:'شعرت سلمى بالاطمئنان، أي شعرت بالراحة والأمان.',prompt:'المعلم: مثّل المعنى بصوتك وكلماتك.'},
  {title:'الاطمئنان في موقف آخر',speaker:'زميلة ليلى',phase:'teach',teacher:'listen',seating:'third-friend',text:'أشعر بالاطمئنان عندما تساعدني صديقتي في موقف يقلقني.',prompt:'المعلم: ادعُ الأطفال لمثال؛ المشاركة اختيارية.'},
  {title:'متى ذهبت سلمى؟',speaker:'الأستاذ',phase:'teach',teacher:'second-explain',question:'متى ذهبت سلمى إلى الحديقة؟',text:'نفكر في كلمة تدل على الوقت.'},
  {title:'كلمة تدل على الوقت',speaker:'سارة',phase:'teach',teacher:'listen',seating:'third-sara',text:'ذهبت صباحًا. تخبرنا كلمة «صباحًا» بوقت الذهاب.',prompt:'المعلم: ما شيء تفعلونه صباحًا؟'},
  {title:'صباحًا في حياتي',speaker:'مريم',phase:'teach',teacher:'listen',seating:'third-book',text:'أذهب إلى المدرسة صباحًا. استخدمتُ كلمة القصة لأتحدث عن يومي.',prompt:'المعلم: أعطِ وقتًا لأمثلة الأطفال.'},
  {title:'نختار كلمة مناسبة',speaker:'الأستاذ',phase:'teach',teacher:'second-explain',seating:'third-book',text:'أختار كلمة تساعد المستمع على فهمي: هل أصف المكان، أم الشعور، أم الوقت؟',notes:['هادئة · وصف','الاطمئنان · شعور','صباحًا · وقت'],prompt:'المعلم: اذكر موقفًا ودع الأطفال يختارون.'},
  {title:'نتذكر معًا',speaker:'الأستاذ',phase:'teach',teacher:'second-explain',question:'أي كلمة تصف مكانًا ليس فيه ضجيج كثير؟',text:'نستمع إلى المحاولات.'},
  {title:'كلمة وجملة',speaker:'ليلى',phase:'teach',teacher:'listen',seating:'third-laila',text:'المكتبة هادئة. وأستطيع استخدام الكلمة نفسها لوصف مكان آخر.',prompt:'المعلم: شجّع جملة أو إشارة أو مشاركة مع زميل.'},
  {title:'قصتي بكلماتي',speaker:'الأستاذ',phase:'teach',teacher:'second-explain',seating:'third-book',text:'اختاروا مكانًا تعرفونه. صفوه، واذكروا وقتًا أو شعورًا يناسبه.',prompt:'المعلم: ساعد من يحتاج، دون إلزام بالحفظ.'},
  {title:'كلمات تبقى معنا',speaker:'سارة',phase:'teach',teacher:'listen',seating:'third-sara',text:'تعلّمنا كلمات من القصة، واستخدمناها لنتحدث عن أماكن ومواقف أخرى.'},
  {title:'إلى لقاء آخر',speaker:'الأستاذ',phase:'teach',teacher:'second-welcome',seating:'third-book',text:'في لقائنا القادم سنحتفظ بكلماتنا ونجربها معًا.',prompt:'المعلم: احتفِ بكل محاولة.',finale:true},
];
