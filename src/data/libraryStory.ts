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
  teacher?: 'ask' | 'listen' | 'explain' | 'notes';
  question?: string;
  notes?: readonly string[];
  activity?: boolean;
  answerReview?: boolean;
  finale?: boolean;
}

// Every turn is learner-paced. The written notes are examples, not a required script.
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
  {title:'ما هوايتك؟',speaker:'الأستاذ',phase:'teach',teacher:'ask',question:'ما الهواية التي تحبينها؟',text:'ما الهواية التي تحبينها؟ اختاري شيئًا تستمتعين به.'},
  {title:'أكتب هوايتي',speaker:'مريم',phase:'teach',teacher:'listen',maryam:'writing',notes:['الرسم'],text:'هوايتي الرسم. سأكتب كلمة «الرسم» حتى أتذكر فكرتي.'},
  {title:'متى تمارسينها؟',speaker:'الأستاذ',phase:'teach',teacher:'ask',question:'متى تحبين ممارستها؟',notes:['الرسم'],text:'متى تحبين ممارستها؟ لا توجد إجابة واحدة صحيحة؛ اختاري ما يناسبك.'},
  {title:'أضيف وقتًا',speaker:'مريم',phase:'teach',teacher:'listen',maryam:'writing',notes:['الرسم','بعد المدرسة'],text:'أرسم بعد المدرسة. سأضيف: «بعد المدرسة».'},
  {title:'ماذا تفعلين فيها؟',speaker:'الأستاذ',phase:'teach',teacher:'ask',question:'ماذا تفعلين عندما تمارسين هوايتك؟',notes:['الرسم','بعد المدرسة'],text:'ماذا تفعلين عندما تمارسين هوايتك؟ اذكري تفصيلًا صغيرًا.'},
  {title:'تفصيل عن الرسم',speaker:'مريم',phase:'teach',teacher:'listen',maryam:'writing',notes:['الرسم','بعد المدرسة','أرسم الطبيعة'],text:'أحب أن أرسم الأشجار والزهور. سأكتب: «أرسم الطبيعة».'},
  {title:'لماذا تحبينها؟',speaker:'الأستاذ',phase:'teach',teacher:'ask',question:'لماذا تحبين هذه الهواية، أو كيف تشعرين؟',notes:['الرسم','بعد المدرسة','أرسم الطبيعة'],text:'لماذا تحبين هذه الهواية، أو كيف تشعرين عندما تمارسينها؟'},
  {title:'أضيف شعوري',speaker:'مريم',phase:'teach',teacher:'listen',maryam:'writing',notes:['الرسم','بعد المدرسة','أرسم الطبيعة','أشعر بالسعادة'],text:'أحب الرسم لأنه يجعلني سعيدة. الآن لديّ أفكار أكثر!'},
  {title:'لكلّ واحدة أفكارها',speaker:'سارة',phase:'teach',teacher:'listen',sara:'writing',laila:'writing',friend:'writing',text:'سأجيب عن الأسئلة بكلماتي عن هوايتي. وليلى وزميلتها تكتبان إجاباتهما أيضًا.'},
  {title:'أرتّب وأتحدث',speaker:'الأستاذ',phase:'teach',teacher:'notes',notes:['الرسم','بعد المدرسة','أرسم الطبيعة','أشعر بالسعادة'],text:'ابدئي باسم الهواية، ثم اختاري تفاصيل عنها، واختمي بما تحبينه فيها. لا تحتاجين إلى حفظ الكلمات حرفيًا.'},
  {title:'فقرة مريم',speaker:'مريم',phase:'teach',teacher:'listen',notes:['الرسم','بعد المدرسة','أرسم الطبيعة','أشعر بالسعادة'],text:'هوايتي الرسم. أحب أن أرسم بعد المدرسة، وأرسم الأشجار والزهور. أشعر بالسعادة عندما أرسم!'},
  {title:'جرّب أسئلتك',speaker:'الأستاذ',phase:'teach',teacher:'ask',activity:true,text:'اختر هواية وأجب عن الأسئلة. اكتب كلمات، أو ارسمها على ورقة، أو قلها بصوتك.'},
  {title:'أحوّل إجاباتي إلى كلام',speaker:'الأستاذ',phase:'teach',teacher:'notes',answerReview:true,text:'انظر إلى أفكارك أو تذكّر ما قلته. ابدأ بهوايتك، وأضف ما تحب من التفاصيل، ثم جرّب قولها بطريقتك.'},
  {title:'أتحدث لمن يستمع',speaker:'الأستاذ',phase:'teach',teacher:'explain',text:'عندما تتحدث، وجّه نظرك بلطف نحو من يستمع إليك، ثم نحو آخر إن أحببت. يمكنك أيضًا النظر قريبًا من الوجوه إذا كان ذلك أريح لك.'},
  {title:'الأسئلة تساعدنا',speaker:'مريم',phase:'teach',teacher:'listen',text:'الآن أعرف كيف أبدأ! ساعدتني الأسئلة على جمع أفكاري، وسأتحدث عنها بطريقتي.',finale:true},
];
