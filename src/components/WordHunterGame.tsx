import { useEffect, useMemo, useRef, useState } from 'react';
import './WordHunterGame.css';
import { saveNames, useClassroom } from '../lib/classroom';

type Question = { prompt: string; options: string[]; answer: string; explanation: string };
type Level = { title: string; subtitle: string; questions: Question[] };
const LEVELS: Level[] = [
  { title: 'صيّاد صغير', subtitle: 'كلمات مألوفة ومرادفات سهلة', questions: [
    {prompt:'سعيد',options:['مسرور','حزين','غاضب','متعب'],answer:'مسرور',explanation:'مسرور تعني سعيدًا.'},
    {prompt:'جميل',options:['رائع','قبيح','بعيد','ثقيل'],answer:'رائع',explanation:'رائع كلمة قريبة من جميل في هذا السياق.'},
    {prompt:'حزين',options:['كئيب','فرح','سريع','قوي'],answer:'كئيب',explanation:'كئيب تعني حزينًا.'},
    {prompt:'كبير',options:['ضخم','صغير','قصير','ناعم'],answer:'ضخم',explanation:'ضخم تعني كبير الحجم.'},
    {prompt:'صغير',options:['ضئيل','عريض','عالٍ','مبلل'],answer:'ضئيل',explanation:'ضئيل تعني صغير الحجم.'},
    {prompt:'سريع',options:['خاطف','بطيء','هادئ','ضعيف'],answer:'خاطف',explanation:'خاطف تعني سريعًا جدًا.'},
    {prompt:'قوي',options:['متين','ضعيف','حزين','قريب'],answer:'متين',explanation:'متين تعني قويًا وثابتًا.'},
    {prompt:'فرح',options:['سرور','خوف','تعب','جوع'],answer:'سرور',explanation:'الفرح والسرور كلمتان متقاربتان.'},
    {prompt:'هادئ',options:['ساكن','صاخب','مزدحم','غاضب'],answer:'ساكن',explanation:'ساكن تعني هادئًا قليل الحركة أو الضجيج.'},
    {prompt:'نظيف',options:['مرتب','متسخ','مكسور','جائع'],answer:'مرتب',explanation:'مرتب كلمة قريبة من نظيف عندما نصف المكان.'},
  ]},
  { title: 'صيّاد ماهر', subtitle: 'أفعال نستخدمها في حديثنا', questions: [
    {prompt:'ذهب',options:['توجّه','عاد','جلس','نام'],answer:'توجّه',explanation:'توجّه تعني ذهب إلى مكان يقصده.'},
    {prompt:'شاهد',options:['رأى','أخفى','لمس','حمل'],answer:'رأى',explanation:'شاهد ورأى متقاربتان في معنى النظر.'},
    {prompt:'تحدّث',options:['تكلّم','صمت','ركض','ضحك'],answer:'تكلّم',explanation:'تكلّم تعني تحدّث.'},
    {prompt:'بدأ',options:['شرع','انتهى','توقّف','انتظر'],answer:'شرع',explanation:'شرع تعني بدأ.'},
    {prompt:'ساعد',options:['أعان','أزعج','ترك','أخفى'],answer:'أعان',explanation:'أعان تعني ساعد.'},
    {prompt:'جلس',options:['قعد','وقف','مشى','طار'],answer:'قعد',explanation:'قعد وجلس لهما معنى متقارب.'},
    {prompt:'أجاب',options:['ردّ','سأل','ابتعد','ابتسم'],answer:'ردّ',explanation:'ردّ تعني أجاب.'},
    {prompt:'نظر',options:['تأمّل','أغمض','سمع','لمس'],answer:'تأمّل',explanation:'تأمّل تعني نظر بتركيز.'},
    {prompt:'فرح',options:['ابتهج','حزن','غضب','تعب'],answer:'ابتهج',explanation:'ابتهج تعني فرح.'},
    {prompt:'عاد',options:['رجع','ذهب','بدأ','قفز'],answer:'رجع',explanation:'رجع تعني عاد.'},
  ]},
  { title: 'بطل الكلمات', subtitle: 'اختر البديل الذي يناسب معنى الجملة', questions: [
    {prompt:'رأيت قطة جميلة، وكانت القطة جميلة جدًا.',options:['رائعة','حزينة','سريعة','بعيدة'],answer:'رائعة',explanation:'نستبدل الكلمة المكررة بـ«رائعة» لتصبح: رأيت قطة جميلة، وكانت رائعة جدًا.'},
    {prompt:'ركض الأرنب بسرعة كبيرة.',options:['بسرعة شديدة','ببطء','بهدوء','بنعاس'],answer:'بسرعة شديدة',explanation:'«بسرعة شديدة» تحافظ على معنى الجملة.'},
    {prompt:'شاهدتُ عصفورًا، ثم شاهدتُ فراشة.',options:['رأيتُ','أكلتُ','حملتُ','سمعتُ'],answer:'رأيتُ',explanation:'«رأيت» بديل مناسب لـ«شاهدت» في هذه الجملة.'},
    {prompt:'تحدثت ليلى مع صديقتها، ثم تحدثت مع أمها.',options:['تكلمت','ركضت','جلست','نامت'],answer:'تكلمت',explanation:'يمكننا قول: تكلمت ليلى مع أمها.'},
    {prompt:'ذهب سامي إلى المكتبة، ثم ذهب إلى البيت.',options:['توجّه','نام','ضحك','رسم'],answer:'توجّه',explanation:'يمكننا تجنب تكرار «ذهب» بقول: ثم توجّه إلى البيت.'},
    {prompt:'ساعدت مريم أختها، ثم ساعدت صديقتها.',options:['أعانت','أخافت','نادَت','سبقت'],answer:'أعانت',explanation:'أعانت تعني ساعدت، وتناسب الجملة.'},
    {prompt:'بدأ الطفل ترتيب ألعابه، ثم بدأ قراءة كتاب.',options:['شرع','ترك','أضاع','أغلق'],answer:'شرع',explanation:'شرع تعني بدأ: ثم شرع قراءة كتاب.'},
    {prompt:'رأيتُ حديقة جميلة، وكانت الحديقة واسعة.',options:['وكانت واسعة','وكانت مزدحمة','وكانت بعيدة','وكانت صغيرة'],answer:'وكانت واسعة',explanation:'نحذف تكرار كلمة «الحديقة» ونقول: رأيتُ حديقة جميلة، وكانت واسعة.'},
    {prompt:'كان الطريق طويلًا، وكان الطريق هادئًا.',options:['وكان هادئًا','وكان سريعًا','وكان حزينًا','وكان صغيرًا'],answer:'وكان هادئًا',explanation:'نحذف تكرار «الطريق» ونقول: كان الطريق طويلًا، وكان هادئًا.'},
    {prompt:'ركضت سارة بسرعة كبيرة نحو أختها.',options:['بسرعة شديدة','ببطء شديد','بصوت منخفض','بفرح كبير'],answer:'بسرعة شديدة',explanation:'هذا البديل يحافظ على معنى السرعة في الجملة.'},
  ]},
  { title: 'رابط الجمل', subtitle: 'كلمات تساعدنا على ترتيب الأفكار وربطها', questions: [
    {prompt:'___ أرتّب حقيبتي، ثم أذهب إلى المدرسة.',options:['أولًا','أخيرًا','لكن','لأن'],answer:'أولًا',explanation:'نقول «أولًا» للخطوة التي نبدأ بها.'},
    {prompt:'غسلت يدي، ___ جلست إلى المائدة.',options:['ثم','لكن','لأن','أخيرًا'],answer:'ثم',explanation:'«ثم» تربط خطوة بما يأتي بعدها.'},
    {prompt:'لبست معطفي، ___ خرجت إلى الحديقة.',options:['بعد ذلك','لأن','لكن','أولًا'],answer:'بعد ذلك',explanation:'«بعد ذلك» تخبرنا أن الفعل حدث لاحقًا.'},
    {prompt:'وضعت الكتب في الحقيبة، و___ أغلقتها.',options:['أخيرًا','أولًا','لكن','لأن'],answer:'أخيرًا',explanation:'«أخيرًا» تصلح للخطوة الأخيرة.'},
    {prompt:'أحب اللعب خارجًا ___ الجو جميل.',options:['لأن','ثم','أخيرًا','لكن'],answer:'لأن',explanation:'«لأن» تذكر سبب حب اللعب.'},
    {prompt:'أردت اللعب، ___ كان وقت النوم.',options:['لكن','ثم','لأن','أولًا'],answer:'لكن',explanation:'«لكن» تربط فكرتين مختلفتين.'},
    {prompt:'___ انتهيت من الرسم، عرضت لوحتي على أمي.',options:['بعد أن','أخيرًا','لأن','لكن'],answer:'بعد أن',explanation:'«بعد أن» توضح أن عرض اللوحة جاء بعد الرسم.'},
    {prompt:'استيقظت مبكرًا، ___ تناولت فطوري.',options:['ثم','لأن','لكن','أخيرًا'],answer:'ثم',explanation:'نستخدم «ثم» لترتيب ما حدث بعد الاستيقاظ.'},
    {prompt:'أحب مدرستي ___ أتعلم وألعب مع أصدقائي.',options:['لأن','لكن','أخيرًا','بعد ذلك'],answer:'لأن',explanation:'«لأن» تصل السبب بما نحبه.'},
    {prompt:'رتبت ألعابي، ___ ساعدت أخي في ترتيب كتبه.',options:['بعد ذلك','لأن','لكن','أولًا'],answer:'بعد ذلك',explanation:'«بعد ذلك» تصل العمل الأول بما فعلته لاحقًا.'},
  ]},
  { title: 'مشاعر وأوصاف', subtitle: 'كلمات أصف بها ما أشعر به وما أراه', questions: [
    {prompt:'صفّق أصدقائي لي بعد العرض، فشعرت أنني ___.',options:['فخور','جائع','مبلل','ضخم'],answer:'فخور',explanation:'الشعور بالفخر يناسب فرحتك بإنجازك.'},
    {prompt:'سمعت صوتًا مفاجئًا في الليل، فشعرت أنني ___.',options:['خائف','لامع','ناعم','واسع'],answer:'خائف',explanation:'الخوف شعور قد يظهر عند سماع صوت مفاجئ.'},
    {prompt:'عرفت أن عائلتي ستزورني غدًا، فصرت ___.',options:['متحمسًا','مكسورًا','باردًا','بعيدًا'],answer:'متحمسًا',explanation:'متحمس تعني فرحًا ومتشوقًا لشيء قادم.'},
    {prompt:'ساعدتني صديقتي عندما احتجت إليها، فشعرت بالامتنان؛ أي كنت ___.',options:['شاكرًا','غاضبًا','متعبًا','مسرعًا'],answer:'شاكرًا',explanation:'شاكر تعني ممتنًا لمن قدّم لك المساعدة.'},
    {prompt:'جلست بهدوء قبل أن أبدأ الرسم، وشعرت أنني ___.',options:['مطمئن','مزدحم','مبلل','ضخم'],answer:'مطمئن',explanation:'مطمئن تعني هادئًا وتشعر بالراحة.'},
    {prompt:'لمستُ قطنًا، فكان ___.',options:['ناعمًا','خشنًا','قاسيًا','حارًا'],answer:'ناعمًا',explanation:'القطن غالبًا ناعم الملمس.'},
    {prompt:'رأيت نجمة تلمع في السماء، بدت ___.',options:['لامعة','مظلمة','مبللة','ثقيلة'],answer:'لامعة',explanation:'لامعة تصف الشيء الذي يضيء أو يعكس الضوء.'},
    {prompt:'حملت حقيبة مليئة بالكتب، فكانت ___.',options:['ثقيلة','خفيفة','ناعمة','هادئة'],answer:'ثقيلة',explanation:'كثرة الكتب تجعل الحقيبة ثقيلة.'},
    {prompt:'بعد أن ركضت طويلًا، شعرت أنني ___.',options:['متعب','لامع','واسع','ناعم'],answer:'متعب',explanation:'الركض الطويل قد يجعلنا نشعر بالتعب.'},
    {prompt:'كان صوت العصفور منخفضًا ولطيفًا، أي كان ___.',options:['هادئًا','صاخبًا','ضخمًا','سريعًا'],answer:'هادئًا',explanation:'هادئ يصف الصوت الذي ليس عاليًا أو مزعجًا.'},
  ]},
  { title: 'أفعال تعبّر بدقة', subtitle: 'أفعال للكلام والحركة والنظر', questions: [
    {prompt:'اقتربت من أختي ونطقت سرًا بصوت منخفض؛ أنا ___.',options:['أهمس','أصرخ','أقفز','أصفق'],answer:'أهمس',explanation:'أهمس تعني أتكلم بصوت خافت.'},
    {prompt:'ناديت صديقي من بعيد بصوت عالٍ؛ أنا ___.',options:['أنادي','أهمس','أبتسم','أرسم'],answer:'أنادي',explanation:'أنادي تعني أرفع صوتي لألفت انتباه شخص.'},
    {prompt:'لمحت عصفورًا يطير بسرعة، أي أنني ___ عصفورًا.',options:['رأيت','أطعمت','سمعت','لمست'],answer:'رأيت',explanation:'رأيت تعني شاهدت بعيني.'},
    {prompt:'نظرت إلى الصورة بتأنٍ لألاحظ تفاصيلها؛ أنا ___.',options:['أتفحّصها','أتركها','أدفعها','أخفيها'],answer:'أتفحّصها',explanation:'أتفحّصها تعني أنظر إليها بعناية.'},
    {prompt:'تحركت على قدميّ ببطء في الممر؛ أنا ___.',options:['أمشي','أطير','أغوص','أزحف'],answer:'أمشي',explanation:'أمشي تعني أتحرك على قدميّ.'},
    {prompt:'تحركت بخطوات سريعة لألحق بالحافلة؛ أنا ___.',options:['أركض','أجلس','أهمس','أنتظر'],answer:'أركض',explanation:'أركض تصف الحركة السريعة على القدمين.'},
    {prompt:'قفزت فوق بركة ماء صغيرة؛ أنا ___.',options:['وثبت','همست','نظرت','جلست'],answer:'وثبت',explanation:'وثب تعني قفز.'},
    {prompt:'قلت لصديقتي كلمات لطيفة لأشجعها؛ أنا ___.',options:['أشجّعها','أخيفها','أتركها','أمنعها'],answer:'أشجّعها',explanation:'أشجّعها تعني أقول لها ما يساعدها على المحاولة.'},
    {prompt:'ضحكت بصوت منخفض حتى لا أوقظ أخي؛ أنا ___.',options:['أضحك بهدوء','أصرخ','أبكي','أنادي'],answer:'أضحك بهدوء',explanation:'أضحك بهدوء تصف ضحكًا لا يوقظ النائم.'},
    {prompt:'أجبت المعلمة عندما سألتني؛ أنا ___ عن السؤال.',options:['أردّ','أختبئ','أقفز','أهمس'],answer:'أردّ',explanation:'أردّ تعني أجيب.'},
  ]},
  { title: 'كلمات المكان والاتجاه', subtitle: 'أحدد أين يوجد الشيء', questions: [
    {prompt:'وضعت الكتاب ___ الحقيبة.',options:['داخل','فوق','بعيدًا','خلف'],answer:'داخل',explanation:'الكتاب في الحقيبة، أي داخلها.'},
    {prompt:'جلست ___ أمي على الأريكة، وكلانا متجاوران.',options:['بجانب','فوق','داخل','بعيدًا'],answer:'بجانب',explanation:'بجانب تعني قرب الشيء أو الشخص.'},
    {prompt:'وقف سامي ___ الباب حتى يفتحه.',options:['أمام','تحت','داخل','بعيدًا'],answer:'أمام',explanation:'أمام الباب تعني في الجهة المقابلة له.'},
    {prompt:'اختبأت الكرة ___ الكرسي، فلم نرها.',options:['تحت','فوق','أمام','داخل'],answer:'تحت',explanation:'تحت الكرسي تعني أسفله.'},
    {prompt:'علّقت أختي الصورة ___ السرير على الحائط.',options:['فوق','داخل','تحت','بين'],answer:'فوق',explanation:'الصورة على الحائط أعلى السرير.'},
    {prompt:'وقفت مريم ___ ليلى وسارة في الصف.',options:['بين','خلف','تحت','داخل'],answer:'بين',explanation:'بين تعني في الوسط بين شيئين أو شخصين.'},
    {prompt:'مشى الطفل ___ أبيه، وكان الأب أمامه.',options:['خلف','فوق','داخل','بين'],answer:'خلف',explanation:'خلف تعني وراء الشخص.'},
    {prompt:'بيتنا ___ المدرسة؛ نصل إليه في دقائق قليلة.',options:['قريب من','فوق','داخل','خلف'],answer:'قريب من',explanation:'قريب من تعني ليس بعيدًا عن المكان.'},
    {prompt:'وضعت الكوب على الطاولة، أي إنه ___ الطاولة.',options:['فوق','تحت','خلف','بين'],answer:'فوق',explanation:'الكوب على سطح الطاولة، أي فوقها.'},
    {prompt:'سارت القطة من الغرفة إلى الحديقة؛ خرجت ___ الغرفة.',options:['من','فوق','بين','تحت'],answer:'من',explanation:'«من الغرفة» تحدد المكان الذي خرجت منه.'},
  ]},
];

const SENTENCE_PRACTICE = [
  { instruction:'استبدل تكرار كلمة «سعيد» بكلمة اكتشفتها.', before:'كان سامي سعيدًا يوم نجاحه، وظل سعيدًا عندما عاد إلى البيت.', beforeBlank:'كان سامي سعيدًا يوم نجاحه، وظل ', afterBlank:' عندما عاد إلى البيت.', answer:'مسرور', complete:'كان سامي سعيدًا يوم نجاحه، وظل مسرورًا عندما عاد إلى البيت.', hint:'اختر كلمة تصف شعور سامي بالفرح.' },
  { instruction:'استخدم كلمة مناسبة بدل تكرار فعل «تحدّث».', before:'تحدّث سامي مع المعلم عن قصته، ثم تحدّث أمام الصف.', beforeBlank:'تحدّث سامي مع المعلم عن قصته، ثم ', afterBlank:' أمام الصف.', answer:'تكلّم', complete:'تحدّث سامي مع المعلم عن قصته، ثم تكلّم أمام الصف.', hint:'ابحث بين كلماتك عن فعل معناه قال أو تحدّث.' },
  { instruction:'أنقذ الجملة من تكرار كلمة «جميلة».', before:'رأيت قطة جميلة، وكانت القطة جميلة جدًا.', beforeBlank:'رأيت قطة جميلة، وكانت ', afterBlank:' جدًا.', answer:'رائعة', complete:'رأيت قطة جميلة، وكانت رائعة جدًا.', hint:'اختر كلمة تصف القطة وصفًا جميلًا، وتناسب كلمة «كانت».' },
  { instruction:'نوّع كلمة الربط بدل تكرار «ثم».', before:'غسلت يدي، ثم جلست إلى المائدة، ثم بدأت آكل.', beforeBlank:'غسلت يدي، ثم جلست إلى المائدة، ', afterBlank:' بدأت آكل.', answer:'بعد ذلك', complete:'غسلت يدي، ثم جلست إلى المائدة، بعد ذلك بدأت آكل.', hint:'اختر عبارة تخبرنا بما حدث بعد الجلوس.' },
  { instruction:'أكمل الجملة بكلمة تصف شعور سامي بإنجازه.', before:'أكمل سامي لوحته، وقال إنه ___ بما صنع.', beforeBlank:'أكمل سامي لوحته، وقال إنه ', afterBlank:' بما صنع.', answer:'فخور', complete:'أكمل سامي لوحته، وقال إنه فخور بما صنع.', hint:'ابحث عن كلمة تصف فرح سامي بعمله.' },
  { instruction:'اختر فعلًا مناسبًا لتكمل كلام سامي.', before:'يلعب سامي في الملعب ويقول: «أنا ___ بسرعة نحو خط النهاية!»', beforeBlank:'يلعب سامي في الملعب ويقول: «أنا ', afterBlank:' بسرعة نحو خط النهاية!»', answer:'أركض', complete:'يلعب سامي في الملعب ويقول: «أنا أركض بسرعة نحو خط النهاية!»', hint:'اختر فعل حركة يناسب سباقًا.' },
  { instruction:'اختر كلمة مكان تناسب ترتيب اللعبة.', before:'وضعت اللعبة ___ الصندوق، ثم أغلقت الغطاء.', beforeBlank:'وضعت اللعبة ', afterBlank:' الصندوق، ثم أغلقت الغطاء.', answer:'داخل', complete:'وضعت اللعبة داخل الصندوق، ثم أغلقت الغطاء.', hint:'أين تصبح اللعبة عندما نغلق الغطاء عليها؟' },
] as const;

type PlayStage = 'discover' | 'transition' | 'sentence' | 'complete';

export function WordHunterGame({ onClose }: { onClose: () => void }) {
  const classroom = useClassroom();
  const [activeNameIndex,setActiveNameIndex]=useState(0), [manageNames,setManageNames]=useState(false), [namesDraft,setNamesDraft]=useState('');
  const [levelIndex,setLevelIndex]=useState(0), [questionIndex,setQuestionIndex]=useState(0);
  const [stage,setStage]=useState<PlayStage>('discover');
  const [chosen,setChosen]=useState<string|null>(null), [selectedWord,setSelectedWord]=useState<string|null>(null);
  const [sentenceDone,setSentenceDone]=useState(false), [sentenceHint,setSentenceHint]=useState(false);
  const [sound,setSound]=useState(false), [effectsOn,setEffectsOn]=useState(true);
  const audioRef=useRef<AudioContext|null>(null);
  const level=LEVELS[Math.min(levelIndex,LEVELS.length-1)], question=level.questions[questionIndex];
  const practice=SENTENCE_PRACTICE[levelIndex];
  const answeredThrough=questionIndex+(chosen?1:0);
  const collectedWords=Array.from(new Set(level.questions.slice(0,answeredThrough).map(item=>item.answer)));
  const activeName=classroom.names.length ? classroom.names[activeNameIndex % classroom.names.length] : null;
  const progress=useMemo(()=>Math.round((questionIndex/level.questions.length)*100),[questionIndex,level.questions.length]);
  useEffect(()=>()=>{window.speechSynthesis?.cancel();void audioRef.current?.close();},[]);
  const playAnswerSound=(correct:boolean)=>{
    if(!effectsOn || !('AudioContext' in window)) return;
    try {
      const context=audioRef.current ?? new AudioContext(); audioRef.current=context;
      if(context.state==='suspended') void context.resume();
      const start=context.currentTime;
      (correct?[660,880]:[330,245]).forEach((frequency,index)=>{
        const oscillator=context.createOscillator(),gain=context.createGain(),at=start+index*.14;
        oscillator.type='sine';oscillator.frequency.setValueAtTime(frequency,at);
        gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(correct ? 0.11 : 0.055,at+.018);gain.gain.exponentialRampToValueAtTime(.0001,at+.13);
        oscillator.connect(gain);gain.connect(context.destination);oscillator.start(at);oscillator.stop(at+.14);
      });
    } catch { /* Sound is a helpful extra; keep the activity available if audio is blocked. */ }
  };
  const speak=(text:string)=>{ if(!sound || !('speechSynthesis' in window)) return; window.speechSynthesis.cancel(); const utterance=new SpeechSynthesisUtterance(text); utterance.lang='ar-SA'; utterance.rate=.82; window.speechSynthesis.speak(utterance); };
  const choose=(option:string)=>{if(chosen) return;setChosen(option);const correct=option===question.answer;playAnswerSound(correct);if(correct&&classroom.names.length>1)setActiveNameIndex(index=>(index+1)%classroom.names.length);};
  const advanceQuestion=()=>{
    if(questionIndex<level.questions.length-1){setQuestionIndex(i=>i+1);setChosen(null);}
    else {setSelectedWord(null);setSentenceDone(false);setSentenceHint(false);setStage('transition');}
  };
  const submitSentence=()=>{
    if(!selectedWord || sentenceDone) return;
    if(selectedWord===practice.answer){setSentenceDone(true);setSentenceHint(false);playAnswerSound(true);}
    else {setSentenceHint(true);playAnswerSound(false);}
  };
  const advanceGroup=()=>{
    if(!sentenceDone) return;
    if(levelIndex<LEVELS.length-1){setLevelIndex(i=>i+1);setQuestionIndex(0);setChosen(null);setSelectedWord(null);setSentenceHint(false);setSentenceDone(false);setStage('discover');}
    else setStage('complete');
  };
  const restart=()=>{setLevelIndex(0);setQuestionIndex(0);setChosen(null);setSelectedWord(null);setSentenceHint(false);setSentenceDone(false);setStage('discover');};
  return <div className="word-hunter-overlay" role="dialog" aria-modal="true" aria-labelledby="word-hunter-title" dir="rtl">
    <section className={`word-hunter-panel is-${stage}`}>
      <button className="word-hunter-close" onClick={onClose} aria-label="إغلاق اللعبة">×</button>
      {stage==='complete' ? <div className="word-hunter-finish hunter-stage-enter">
        <div className="hunter-mascot" aria-hidden="true">🌟</div><p className="hunter-kicker">انتهت جولة التعلّم</p><h2 id="word-hunter-title">أحسنت المشاركة!</h2><p>اكتشفت كلمات جديدة، ثم استخدمتها في جمل مفيدة. جرّب أن تستعمل كلمة جديدة في حديثك اليومي.</p>
        <div className="hunter-actions"><button className="hunter-primary" onClick={restart}>ابدأ جولة جديدة</button><button className="hunter-secondary" onClick={onClose}>العودة للكوكب</button></div>
      </div> : <>
        <div className="hunter-head"><div><p className="hunter-kicker">✦ لعبة تعليمية · الأعمار ٦–٩</p><h2 id="word-hunter-title">صيّاد الكلمات</h2></div><div className="hunter-sound-controls"><button className={`hunter-sound${effectsOn?' is-on':''}`} onClick={()=>setEffectsOn(s=>!s)} aria-pressed={effectsOn}>🔔 مؤثرات {effectsOn?'مفعّلة':'متوقفة'}</button><button className={`hunter-sound${sound?' is-on':''}`} onClick={()=>setSound(s=>!s)} aria-pressed={sound}>🗣️ {sound?'إيقاف القراءة':'استمع'}</button></div></div>
        <div className="hunter-level"><span>{level.title}</span><small>{level.subtitle}</small></div>
        <div className="hunter-progress-line"><span style={{width:`${stage==='discover'?progress:100}%`}} /></div>
        <div className="hunter-turn-bar" aria-live="polite">
          <div><small>دور الإجابة الآن</small><strong>{activeName ?? 'أضفوا أسماء الأطفال لتوزيع الأدوار'}</strong>{activeName && <span>بعد الإجابة الصحيحة ينتقل الدور للطفل التالي</span>}</div>
          <button type="button" className="hunter-secondary" onClick={()=>{setNamesDraft(classroom.names.join('\n'));setManageNames(value=>!value);}}>{classroom.names.length?'إدارة الأسماء':'إضافة الأسماء'}</button>
        </div>
        {manageNames && <form className="hunter-names-editor" onSubmit={event=>{event.preventDefault();const names=saveNames(namesDraft);setActiveNameIndex(index=>names.length?index%names.length:0);setManageNames(false);}}>
          <label htmlFor="hunter-classroom-names">أسماء الأطفال، اسم واحد في كل سطر</label>
          <textarea id="hunter-classroom-names" rows={4} value={namesDraft} onChange={event=>setNamesDraft(event.target.value)} placeholder={'ليلى\nسامي\nمريم'} />
          <div><small>تُحفظ الأسماء نفسها المستخدمة في أدوات الصف.</small><button type="submit" className="hunter-primary">حفظ الأسماء</button></div>
        </form>}
        <div className="hunter-group-progress" aria-label="تقدم المجموعة">
          <span className={stage==='discover'?'is-current':'is-done'}>١. اكتشاف الكلمات {stage!=='discover'?'✓':''}</span>
          <span className={stage==='sentence'?'is-current':''}>٢. إنقاذ الجملة</span>
          <span>{levelIndex<LEVELS.length-1?'المجموعة التالية مقفلة حتى نكمل الجملة':'نهاية الجولة'}</span>
        </div>
        {stage==='discover' && <div className="hunter-stage-enter">
          <div className="hunter-count"><span>السؤال {questionIndex+1} من ١٠</span><span>يقدّم الأستاذ اللعبة خطوةً خطوة</span></div>
          <button className="hunter-read" onClick={()=>speak(`${question.prompt}. ${question.options.join('. ')}`)} aria-label="اقرأ السؤال والخيارات بصوت مسموع">🔈 اقرأ السؤال</button>
          <div className="hunter-question"><div className="hunter-mascot" aria-hidden="true">👨‍🏫</div><p>{levelIndex===3?'اختر كلمة الربط المناسبة:':questionIndex===0&&levelIndex<2?'اختر كلمة قريبة في المعنى:':'اختر البديل الأنسب:'}</p><h3>{question.prompt}</h3></div>
          <div className="hunter-options" role="group" aria-label="خيارات الإجابة">{question.options.map((option,i)=><button key={option} disabled={!!chosen} className={`hunter-option${chosen===option?' is-selected':''}${chosen&&option===question.answer?' is-correct':''}${chosen&&option!==question.answer?' is-falling':''}${chosen===option&&option!==question.answer?' is-wrong':''}`} onClick={()=>choose(option)}><span>{['أ','ب','ج','د'][i]}</span>{option}</button>)}</div>
          {collectedWords.length>0 && <div className="hunter-collected-strip" aria-label="الكلمات التي جمعتها حتى الآن"><small>كلماتك حتى الآن</small>{collectedWords.map((word,i)=><span key={word} style={{'--word-i':i} as React.CSSProperties}>{word}</span>)}</div>}
          {chosen && <div className={`hunter-feedback${chosen===question.answer?' is-correct':' is-wrong'}`} role="status"><strong>{chosen===question.answer?'أحسنت! إجابة مناسبة ✨':'محاولة جيدة، لنجرب فهم السياق'}</strong><p>{chosen===question.answer?question.explanation:`فكّر في معنى الجملة. ${question.explanation}`}</p><button onClick={advanceQuestion} className="hunter-primary">{questionIndex===level.questions.length-1?'اجمع الكلمات ←':'التالي ←'}</button></div>}
        </div>}
        {stage==='transition' && <div className="hunter-transition hunter-stage-enter">
          <div className="hunter-transition-mark" aria-hidden="true">✦</div><p className="hunter-kicker">اكتشاف الكلمات مكتمل</p><h3>كلماتك سترافقك إلى الجملة</h3><p>جمعت هذه المجموعة خلال أسئلة الأستاذ. انظر كيف تختار منها كلمة تناسب المعنى.</p>
          <div className="hunter-collected-words" aria-label="الكلمات التي جمعها الطفل">{collectedWords.map((word,i)=><span key={word} style={{'--word-i':i} as React.CSSProperties}>{word}</span>)}</div>
          <div className="hunter-stage-status"><span>اكتشاف الكلمات <b>مكتمل ✓</b></span><span>إنقاذ الجملة <b>الآن</b></span><span>المجموعة التالية <b>بعد الإكمال</b></span></div>
          <button className="hunter-primary" onClick={()=>setStage('sentence')}>لنستخدم كلماتنا في جملة ←</button>
        </div>}
        {stage==='sentence' && <div className="hunter-sentence hunter-stage-enter">
          <p className="hunter-kicker">المرحلة الثانية · {practice.instruction}</p><h3>أنقذ الجملة من التكرار</h3>
          <p className="hunter-sentence-original">{practice.before}</p>
          <div className="hunter-sentence-fill" aria-label="الجملة بعد التحسين">
            <span>{practice.beforeBlank}</span><button className={`${sentenceDone?'is-filled is-correct':''}${selectedWord&&!sentenceDone?'has-selection':''}`} onClick={submitSentence} aria-label="ضع الكلمة المختارة هنا">{sentenceDone?practice.answer:selectedWord??'اختر بطاقة ثم اضغط هنا'}</button><span>{practice.afterBlank}</span>
          </div>
          {sentenceDone && <p className="hunter-sentence-complete" role="status">{practice.complete}</p>}
          <p className="hunter-card-instruction">الكلمات التي جمعتها في المرحلة الأولى:</p>
          <div className="hunter-word-tray" role="group" aria-label="الكلمات المجموعة">{collectedWords.map((word,i)=><button key={word} className={`hunter-word-card${selectedWord===word?' is-chosen':''}${sentenceDone&&word===practice.answer?' is-correct':''}`} disabled={sentenceDone} onClick={()=>{setSelectedWord(word);setSentenceHint(false);}} style={{'--word-i':i} as React.CSSProperties}>{word}</button>)}</div>
          {sentenceHint && <p className="hunter-sentence-hint" role="status">{practice.hint} اختر بطاقة أخرى، ثم جرّب وضعها في الفراغ.</p>}
          {sentenceDone ? <div className="hunter-stage-status is-done"><span>اكتشاف الكلمات <b>مكتمل ✓</b></span><span>إنقاذ الجملة <b>مكتمل ✓</b></span><span>المجموعة التالية <b>{levelIndex<LEVELS.length-1?'مفتوحة ✓':'اكتملت الجولة ✓'}</b></span></div> : <p className="hunter-sentence-hint">اضغط بطاقة من كلماتك، ثم اضغط الفراغ لإكمال الجملة.</p>}
          <button className="hunter-primary" disabled={!sentenceDone} onClick={advanceGroup}>{levelIndex<LEVELS.length-1?'افتح المجموعة التالية ←':'إنهاء الجولة ✓'}</button>
        </div>}
      </>}
    </section>
  </div>;
}
