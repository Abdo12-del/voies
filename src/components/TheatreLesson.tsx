import { useCallback, useEffect, useRef, useState } from 'react';
import { THEATRE_CURRICULUM_SESSIONS, THEATRE_STORY, type TheatreScene } from '../data/theatreStory';
import { Icon } from './icons';
import { VoiceCloseup } from './VoiceCloseup';
import './LibraryLesson.css';
import './TheatreLesson.css';

interface Props { id:number; mode:'learn'|'review'; onBack:()=>void; onPickSpeaker:()=>void; onComplete:()=>void }

export function audienceAsset(_audience?: TheatreScene['audience']) {
  // منصة واحدة نظيفة؛ الفتيات يُركَّبن كوضعيات شفافة فوقها في كل لقطة.
  return 'stage-empty';
}

const THEATRE_AUDIENCE: ReadonlyArray<{src:string;left:number;bottom:number;height:number;flip?:boolean}> = [
  { src:'/lesson-six/cast/maryam-seated.webp', left:3, bottom:3, height:58 },
  { src:'/lesson-six/cast/sara-seated.webp', left:12, bottom:4, height:58, flip:true },
  { src:'/lesson-six/cast/laila-seated.webp', left:22, bottom:3, height:58 },
  { src:'/lesson-six/cast/friend-seated.webp', left:32, bottom:4, height:58, flip:true },
] as const;

// الأداء المسرحي يُركّب الآن من منصة نظيفة ووضعيات شفافة مستقلة.
// لا نعيد رسم الطفلة داخل الخلفية؛ وهكذا تبقى فروق العمر والطول ثابتة.
const PERFORMANCE_CAST: Record<NonNullable<TheatreScene['performer']>,string> = {
  maryam:'/lesson-six/cast/maryam-confident.webp',
  'maryam-speaking':'/lesson-six/cast/maryam-asking.webp',
  sara:'/lesson-six/cast/sara-standing.webp',
  laila:'/lesson-six/cast/laila-example.webp',
  friend:'/lesson-six/cast/friend-standing.webp',
};

const JOURNEY_IMAGES = [
  '/lesson-three/library-background.webp', '/lesson-three/seating/teacher-listening.webp', '/lesson-three/teacher-near/explain.webp',
  ...['library-inside','library-threshold','library-exit','garden','exterior','doorway','foyer'].map(name => `/lesson-four/scene-${name}.webp`),
  '/lesson-four/stage-audience.webp',
];

/** A short, skippable journey between the library conversation and the theatre. */
function TheatreJourney({onFinish,onSkip}:{onFinish:()=>void;onSkip:()=>void}) {
  const [status,setStatus] = useState<'loading'|'ready'|'error'>('loading');
  const [phase,setPhase] = useState(0);
  const skip = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    skip.current?.focus({preventScroll:true});
    let active = true;
    const timeout = window.setTimeout(() => {if (active) setStatus('error');},12000);
    const load = (src:string) => new Promise<void>((resolve,reject) => {
      const image = new Image();
      image.onload = () => {void (typeof image.decode === 'function' ? image.decode().catch(() => {}) : Promise.resolve()).then(resolve);};
      image.onerror = () => reject(new Error('image load failed'));
      image.src = src;
    });
    void Promise.all(JOURNEY_IMAGES.map(load)).then(() => {if (active) {clearTimeout(timeout);setStatus('ready');}}).catch(() => {if (active) {clearTimeout(timeout);setStatus('error');}});
    return () => {active=false;clearTimeout(timeout);};
  },[]);
  useEffect(() => {
    if (status !== 'ready') return;
    const timings = [1800,4200,6800,10200,14600];
    const timers = timings.map((time,i) => window.setTimeout(()=>setPhase(i+1),time));
    timers.push(window.setTimeout(onFinish,18000));
    return () => timers.forEach(clearTimeout);
  },[status,onFinish]);
  const frames = [0,7,8,1,2,3];
  return <main className="theatre-journey" dir="rtl" aria-label="الطريق من المكتبة إلى المسرح">
    <h1 className="sr-only">الطريق من المكتبة إلى المسرح</h1>
    {status === 'ready' && [phase-1,phase].filter(step=>step>=0).map(step => <div key={step} className={`theatre-journey-frame is-route-${frames[step]}`} aria-hidden="true">
      {step === 0 && <div className="theatre-library" aria-hidden="true"><img className="theatre-library-group" src="/lesson-three/seating/teacher-listening.webp" alt=""/><img className="theatre-library-teacher" src="/lesson-three/teacher-near/explain.webp" alt=""/></div>}
    </div>)}
    <p className="theatre-journey-status" role="status">{status === 'loading' ? 'نجهّز الطريق إلى المسرح...' : status === 'error' ? 'تعذّر تحميل الانتقال، يمكنكم الذهاب إلى المسرح مباشرةً.' : ['تستعد الفتيات لزيارة المسرح.','تقترب الفتيات من باب المكتبة.','تعبر الفتيات باب المكتبة إلى الخارج.','خرجت الفتيات من المكتبة متوجهات إلى المسرح.','تمرّ الفتيات عبر الحديقة قرب ساحة النافورة.','اقتربت الفتيات من المسرح.'][phase]}</p>
    <button className="theatre-journey-skip" ref={skip} type="button" onClick={onSkip}>تخطّي الانتقال <span aria-hidden="true">←</span></button>
  </main>;
}

// The teacher sees each spoken scene; only the movement between two scenes is automatic.
function TheatrePassage({from,onFinish}:{from:4|5|6;onFinish:()=>void}) {
  const [arriving,setArriving] = useState(false);
  const skip=useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    skip.current?.focus({preventScroll:true});
    const transition=window.setTimeout(()=>setArriving(true),700);
    const finish=window.setTimeout(onFinish,3600);
    return ()=>{clearTimeout(transition);clearTimeout(finish);};
  },[onFinish]);
  const start=from-1, end=from;
  return <main className="theatre-journey" dir="rtl" aria-label="الانتقال داخل المسرح">
    <h1 className="sr-only">الانتقال داخل المسرح</h1>
    {[start,...(arriving ? [end] : [])].map(frame=><div key={frame} className={`theatre-journey-frame is-route-${frame}`} aria-hidden="true">
    </div>)}
    <p className="theatre-journey-status" role="status">{from===4 ? 'تقترب الفتيات من مدخل المسرح.' : from===5 ? 'تدخل الفتيات إلى البهو.' : 'تتجه الفتيات إلى القاعة.'}</p>
    <button className="theatre-journey-skip" ref={skip} type="button" onClick={onFinish}>تخطّي الانتقال <span aria-hidden="true">←</span></button>
  </main>;
}

export function TheatreLesson({mode,onBack,onPickSpeaker,onComplete}:Props) {
  const [index,setIndex] = useState(0);
  const [journey,setJourney] = useState(false);
  const [passage,setPassage] = useState<4|5|6|null>(null);
  const heading=useRef<HTMLHeadingElement>(null);
  const card=useRef<HTMLElement>(null);
  const gesture=useRef<{x:number;y:number}|null>(null);
  const scene=THEATRE_STORY[index];
  const finishJourney=useCallback(()=>{setJourney(false);setIndex(4);},[]);
  const finishPassage=useCallback(()=>{if (passage!==null) setIndex(passage+1);setPassage(null);},[passage]);
  const goTo=useCallback((next:number)=>{
    if (journey || passage!==null) return;
    const animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (index===3 && next===4 && animate) {setJourney(true);return;}
    if ((index===4 || index===5 || index===6) && next===index+1 && animate) {setPassage(index);return;}
    setIndex(Math.max(0,Math.min(THEATRE_STORY.length-1,next)));
  },[index,journey,passage]);
  useEffect(()=>{if (card.current) card.current.scrollTop=0;heading.current?.focus({preventScroll:true});},[index]);
  useEffect(()=>{
    for (const path of Object.values(PERFORMANCE_CAST)) {
      const image = new Image();
      image.src = path;
    }
    for (const name of ['stage-empty','actor-nabil','actor-calm','actor-question','actor-wonder','actor-reading','actor-project','actor-monotone','coach-hadi','coach-listen','coach-pause','coach-breathing','performance-stage']) {
      const img = new Image();
      img.src = `/lesson-four/${name}.webp`;
    }
  },[]);
  useEffect(()=>{
    const handler=(event:KeyboardEvent)=>{
      if(document.querySelector('[role=dialog], dialog[open]') || (event.target as HTMLElement|null)?.closest('input, textarea, select, [contenteditable]')) return;
      if(event.key==='ArrowLeft') {event.preventDefault();goTo(index+1);}
      else if(event.key==='ArrowRight') {event.preventDefault();goTo(index-1);}
      else if(event.key==='Home') {event.preventDefault();goTo(0);}
      else if(event.key==='End') {event.preventDefault();goTo(THEATRE_STORY.length-1);}
    };
    window.addEventListener('keydown',handler);return ()=>window.removeEventListener('keydown',handler);
  },[index,goTo]);
  if (journey) return <TheatreJourney onFinish={finishJourney} onSkip={finishJourney} />;
  if (passage!==null) return <TheatrePassage from={passage} onFinish={finishPassage} />;
  return <main className="theatre-lesson" dir="rtl" aria-label="الحصة الرابعة: موضوع يخصني">
    <div className="library-top">
      <button type="button" onClick={onBack}><Icon name="back" size={18}/> العودة إلى رحلتي</button>
      {mode==='review' && <span>وضع المراجعة</span>}
      <button type="button" onClick={onPickSpeaker}><Icon name="wheel" size={18}/> مَن يتحدث؟</button>
    </div>
    <section className={`theatre-stage is-${scene.setting}`} aria-label={`المشهد ${index+1} من ${THEATRE_STORY.length}: ${scene.title}`}
      onTouchStart={event=>{const p=event.changedTouches[0];gesture.current={x:p.clientX,y:p.clientY};}}
      onTouchEnd={event=>{const p=event.changedTouches[0],start=gesture.current;gesture.current=null;if(start && !(event.target as HTMLElement).closest('button') && Math.abs(p.clientX-start.x)>=48 && Math.abs(p.clientX-start.x)>Math.abs(p.clientY-start.y)*1.2) goTo(index+(p.clientX<start.x?1:-1));}}
      onTouchCancel={()=>{gesture.current=null;}}>
      {scene.setting==='classroom' && <div className="theatre-classroom" aria-hidden="true"><img src="/lesson-three/poses/teacher-classroom.webp" alt=""/></div>}
      {scene.setting==='library' && <div className="theatre-library" aria-hidden="true"><img className="theatre-library-group" src="/lesson-three/seating/teacher-listening.webp" alt=""/><img className="theatre-library-teacher" src="/lesson-three/teacher-near/explain.webp" alt=""/></div>}
      {['outside','doorway','foyer'].includes(scene.setting) && <div className={`theatre-entry-scene is-${scene.setting}`} aria-hidden="true" />}
      {scene.setting==='voice' && <VoiceCloseup pose={scene.voicePose ?? 'explaining'} part={scene.voicePart ?? 'air'} />}
      {scene.setting==='performance' && <div className="theatre-illustration theatre-performance" aria-hidden="true" style={{backgroundImage:'url(/lesson-four/performance-stage.webp)'}}>
        <img className={`theatre-performance-figure is-${scene.performer}`} src={PERFORMANCE_CAST[scene.performer ?? 'maryam']} alt="" draggable={false}/>
      </div>}
      {scene.setting==='paper' && <div className="performance-paper" role="region" aria-label={`نص قراءة ${scene.speaker}`}>
        <p className="performance-paper-label">ورقة القراءة · {scene.speaker}</p>
        {scene.paperLines?.map(line => <p className="performance-paper-line" key={line}>{line}</p>)}
      </div>}
      {(scene.setting==='auditorium' || scene.setting==='stage') && <div className="theatre-illustration" aria-hidden="true" style={{backgroundImage:`url(/lesson-four/${audienceAsset(scene.audience)}.webp)`}}>
        {THEATRE_AUDIENCE.map(girl=><img key={girl.src} className={`theatre-audience-figure${girl.flip ? ' is-flipped' : ''}`} src={girl.src} alt="" draggable={false} style={{left:`${girl.left}%`,bottom:`${girl.bottom}%`,height:`${girl.height}%`}} />)}
        {scene.setting==='stage' && <><img className="theatre-actor" src={`/lesson-four/${scene.actor}.webp`} alt=""/>
        <img className="theatre-coach" src={`/lesson-four/${scene.coach}.webp`} alt=""/></>}
      </div>}
      <article ref={card} className="theatre-card" tabIndex={0} aria-label="نص المشهد وإرشادات المعلم">
        <p className="theatre-eyebrow">✦ {scene.session ? THEATRE_CURRICULUM_SESSIONS[scene.session].label : `المحطة الرابعة · ${scene.setting==='classroom'?'القسم':scene.setting==='library'?'المكتبة':'المسرح'}`}{scene.phase && ` · ${scene.phase}`}</p>
        <h1 ref={heading} tabIndex={-1}>{scene.title}</h1>
        <span className="theatre-speaker">{scene.speaker}</span>
        <p className="theatre-dialogue">{scene.text}</p>
        {scene.example && <p className="theatre-example">{scene.example}</p>}
        {scene.prompt && <p className="theatre-prompt">{scene.prompt}</p>}
        {scene.finale && (mode==='review' ? <><p className="theatre-review">هذه مراجعة ولا تغيّر تقدّم الرحلة.</p><button className="theatre-finish" type="button" onClick={onBack}>العودة إلى رحلتي</button></> : <button className="theatre-finish" type="button" onClick={onComplete}>إنهاء الحصة ✓</button>)}
      </article>
    </section>
    <nav className="theatre-nav" aria-label="التنقّل بين مشاهد الحصة">
      <button type="button" disabled={index===0} onClick={()=>goTo(index-1)}><Icon name="chevron-right" size={18}/> السابق</button>
      <span><bdi>المشهد {index+1} من {THEATRE_STORY.length}</bdi></span>
      <button type="button" disabled={index===THEATRE_STORY.length-1} onClick={()=>goTo(index+1)}>التالي <Icon name="chevron-left" size={18}/></button>
    </nav>
  </main>;
}
