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
  teacher?: 'ask' | 'listen' | 'explain' | 'notes' | 'second-welcome' | 'second-explain';
  seating?: 'second-two' | 'second-welcome' | 'second-sara' | 'second-friend' | 'second-laila';
  question?: string;
  notes?: readonly string[];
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
  {title:'الأسئلة تفتح الأفكار',speaker:'الأستاذ',phase:'teach',teacher:'second-explain',text:'أحسنتن! استخدمنا الأسئلة مع موضوع جديد، ورتّبت كل واحدة أفكارها. يمكننا أن نلتقي مرة أخرى ونتحدث عن موضوع آخر.',finale:true},
];
