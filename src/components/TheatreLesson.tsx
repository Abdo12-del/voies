import { useCallback, useEffect, useRef, useState } from 'react';
import { THEATRE_STORY } from '../data/theatreStory';
import { Icon } from './icons';
import './LibraryLesson.css';
import './TheatreLesson.css';

interface Props { id:number; mode:'learn'|'review'; onBack:()=>void; onPickSpeaker:()=>void; onComplete:()=>void }

const JOURNEY_IMAGES = [
  '/lesson-three/entry/open.webp', '/lesson-four/journey-garden.webp',
  '/lesson-four/theatre-exterior.webp', '/lesson-four/entrance-doors.webp', '/lesson-four/foyer.webp',
  '/lesson-four/theatre-interior.webp', '/lesson-four/audience.webp', '/lesson-four/girls-entering.webp',
  ...['maryam','sara','laila','laila-friend'].map(name => `/lesson-three/poses/${name}-walking.webp`),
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
    const timings = [3300,7000,10000,13000,16000];
    const timers = timings.map((time,i) => window.setTimeout(()=>setPhase(i+1),time));
    timers.push(window.setTimeout(onFinish,18500));
    return () => timers.forEach(clearTimeout);
  },[status,onFinish]);
  return <main className="theatre-journey" dir="rtl" aria-label="الطريق من المكتبة إلى المسرح">
    <h1 className="sr-only">الطريق من المكتبة إلى المسرح</h1>
    {status === 'ready' && [phase-1,phase].filter(frame=>frame>=0).map(frame => <div key={frame} className={`theatre-journey-frame is-route-${frame}`} aria-hidden="true">
      {frame < 2 ? <div className="theatre-journey-walkers">
        {['maryam','sara','laila','laila-friend'].map(name => <div key={name} className={`theatre-journey-walker is-${name}`}><img src={`/lesson-three/poses/${name}-walking.webp`} alt="" /></div>)}
      </div> : frame < 5 ? <img className="theatre-journey-arrival" src="/lesson-four/girls-entering.webp" alt="" /> : <img className="theatre-journey-audience" src="/lesson-four/audience.webp" alt="" />}
    </div>)}
    <p className="theatre-journey-status" role="status">{status === 'loading' ? 'نجهّز الطريق إلى المسرح...' : status === 'error' ? 'تعذّر تحميل الانتقال، يمكنكم الذهاب إلى المسرح مباشرةً.' : ['خرجت الفتيات من المكتبة متوجهات إلى المسرح.','تمشي الفتيات عبر الحديقة قرب ساحة النافورة.','اقتربت الفتيات من المسرح.','هيا نعبر المدخل معًا!','تمشي الفتيات في البهو نحو القاعة.','دخلت الفتيات القاعة وجلسن في انتظار الممثلين.'][phase]}</p>
    <button className="theatre-journey-skip" ref={skip} type="button" onClick={onSkip}>تخطّي الانتقال <span aria-hidden="true">←</span></button>
  </main>;
}

export function TheatreLesson({mode,onBack,onPickSpeaker,onComplete}:Props) {
  const [index,setIndex] = useState(0);
  const [journey,setJourney] = useState(false);
  const heading=useRef<HTMLHeadingElement>(null);
  const gesture=useRef<{x:number;y:number}|null>(null);
  const scene=THEATRE_STORY[index];
  const finishJourney=useCallback(()=>{setJourney(false);setIndex(7);},[]);
  const skipJourney=useCallback(()=>{setJourney(false);setIndex(4);},[]);
  const goTo=useCallback((next:number)=>{
    if (journey) return;
    if (index===3 && next===4 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {setJourney(true);return;}
    setIndex(Math.max(0,Math.min(THEATRE_STORY.length-1,next)));
  },[index,journey]);
  useEffect(()=>{heading.current?.focus({preventScroll:true});},[index]);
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
  if (journey) return <TheatreJourney onFinish={finishJourney} onSkip={skipJourney} />;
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
      {['outside','doorway','foyer'].includes(scene.setting) && <div className={`theatre-entry-scene is-${scene.setting}`} aria-hidden="true">
        <img className="theatre-entry-girls" src="/lesson-four/girls-entering.webp" alt="" />
      </div>}
      {scene.setting==='auditorium' && <div className="theatre-illustration" aria-hidden="true"><img className="theatre-audience" src="/lesson-four/audience.webp" alt=""/></div>}
      {scene.setting==='stage' && <div className="theatre-illustration" aria-hidden="true">
        <img className="theatre-actor" src={`/lesson-four/${scene.actor}.webp`} alt=""/>
        <img className="theatre-coach" src={`/lesson-four/${scene.coach}.webp`} alt=""/>
        <img className="theatre-audience" src={`/lesson-four/${scene.audience}.webp`} alt=""/>
      </div>}
      <article className="theatre-card" tabIndex={0} aria-label="نص المشهد وإرشادات المعلم">
        <p className="theatre-eyebrow">✦ الحصة الرابعة · {scene.setting==='classroom'?'القسم':scene.setting==='library'?'المكتبة':'المسرح'}</p>
        <h1 ref={heading} tabIndex={-1}>{scene.title}</h1>
        <span className="theatre-speaker">{scene.speaker}</span>
        <p className="theatre-dialogue">{scene.text}</p>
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
