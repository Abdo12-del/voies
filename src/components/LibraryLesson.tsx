import { useCallback, useEffect, useRef, useState } from 'react';
import { LIBRARY_STORY, type LibraryScene } from '../data/libraryStory';
import { Icon } from './icons';
import './LibraryLesson.css';

interface Props { id:number; mode:'learn' | 'review'; onBack:()=>void; onPickSpeaker:()=>void; onComplete:()=>void }
const pose = (name:string) => `/lesson-three/poses/${name}.webp`;
const QUESTIONS = ['ما هوايتي؟','متى أمارسها؟','ماذا أفعل فيها؟','لماذا أحبّها أو كيف أشعر؟'];

function People({scene}:{scene:LibraryScene}) {
  if (scene.phase === 'classroom') return null;
  const arrival = scene.phase === 'arrival';
  const joining = scene.phase === 'joining';
  const teacher = ['walk','notice','teach'].includes(scene.phase);
  const teacherPose = scene.phase === 'walk' ? 'walking' : scene.phase === 'notice' ? 'notice' : scene.teacher ?? 'listen';
  // One illustration per moment keeps the table and all four chairs in the
  // same perspective, rather than layering incompatible seated poses over it.
  const facingTeacher = scene.phase === 'notice' || scene.phase === 'teach';
  const seating = arrival ? 'empty' : ['seated','joining'].includes(scene.phase) ? (scene.sara === 'speaking' ? 'two-sara-speaking' : 'two')
    : scene.sara === 'writing' ? 'writing' : scene.maryam === 'writing' ? (facingTeacher ? 'teacher-maryam-writing' : 'maryam-writing') : facingTeacher ? 'teacher-listening' : 'group-concept';
  return <div className={`library-people is-${scene.phase}`} aria-hidden="true">
    <img className="library-seating" data-seating={seating} src={`/lesson-three/seating/${seating}.webp`} alt="" />
    {arrival && <>
      <div className="library-walker is-maryam" data-person="maryam"><img src={pose('maryam-walking')} alt="" /></div>
      <div className="library-walker is-sara" data-person="sara"><img src={pose('sara-walking')} alt="" /></div>
    </>}
    {joining && <>
      <div className="library-walker is-laila" data-person="laila"><img src={pose('laila-walking')} alt="" /></div>
      <div className="library-walker is-friend" data-person="friend"><img src={pose('laila-friend-walking')} alt="" /></div>
    </>}
    {teacher && <div className={`library-standing-teacher${scene.phase === 'walk' ? ' is-distant' : ''}`} data-person="teacher"><img key={teacherPose} src={scene.phase === 'walk' ? pose('teacher-walking') : `/lesson-three/teacher-near/${teacherPose}.webp`} alt="" /></div>}
  </div>;
}

const ENTRY_FRAMES = ['/lesson-three/entry/closed.webp','/lesson-three/entry/ajar.webp','/lesson-three/entry/open.webp','/lesson-three/library-background.webp','/lesson-three/seating/empty.webp'];

/** A fixed-camera sequence of still drawings; only the doors change. */
function LibraryEntry({onFinish}:{onFinish:()=>void}) {
  const [status,setStatus] = useState<'loading'|'ready'|'error'>('loading');
  const skip = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    skip.current?.focus({preventScroll:true});
    let active=true;
    const timeout = window.setTimeout(() => { if (active) setStatus('error'); }, 12000);
    const load = (src:string) => new Promise<void>((resolve,reject) => {
      const image = new Image();
      image.onload = () => { void (typeof image.decode === 'function' ? image.decode().catch(() => {}) : Promise.resolve()).then(resolve); };
      image.onerror = () => reject(new Error('image load failed'));
      image.src = src;
    });
    void Promise.all(ENTRY_FRAMES.map(load)).then(() => {if(active) {clearTimeout(timeout);setStatus('ready');}}).catch(() => {if(active) {clearTimeout(timeout);setStatus('error');}});
    return () => {active=false;clearTimeout(timeout);};
  },[]);
  useEffect(() => {
    if (status !== 'ready') return;
    const timer=window.setTimeout(onFinish,5200);
    return () => clearTimeout(timer);
  },[status,onFinish]);
  return <main className={`library-entry${status === 'ready' ? ' is-playing' : ''}`} aria-label="الانتقال إلى المكتبة">
    <h1 className="sr-only">الانتقال إلى المكتبة</h1>
    <div className="library-entry-frame is-closed" aria-hidden="true" />
    <div className="library-entry-frame is-ajar" aria-hidden="true" />
    <div className="library-entry-frame is-open" aria-hidden="true" />
    <div className="library-entry-frame is-inside" aria-hidden="true">
      <div className="library-art"><div className="library-people">
        <img className="library-seating" src="/lesson-three/seating/empty.webp" alt="" />
      </div></div>
    </div>
    <p className="library-entry-status" role="status">{status === 'loading' ? 'نجهّز الطريق إلى المكتبة...' : status === 'error' ? 'تعذّر تحميل الانتقال، يمكنك الدخول مباشرةً.' : 'هيا ندخل المكتبة...'}</p>
    <button className="library-entry-skip" ref={skip} type="button" onClick={onFinish}>تخطّي الانتقال <span aria-hidden="true">←</span></button>
  </main>;
}

export function LibraryLesson({mode,onBack,onPickSpeaker,onComplete}:Props) {
  const [index,setIndex] = useState(0);
  const [answers,setAnswers] = useState(['','','','']);
  const [entering,setEntering] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const gesture = useRef<{x:number;y:number}|null>(null);
  const scene = LIBRARY_STORY[index];
  const thoughtScene = Boolean(scene.question || scene.activity);
  const finishEntry = useCallback(() => {setEntering(false);setIndex(1);}, []);
  const goTo = useCallback((next:number) => {
    if (entering) return;
    if (index === 0 && next === 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {setEntering(true);return;}
    setIndex(Math.max(0,Math.min(LIBRARY_STORY.length-1,next)));
  }, [entering,index]);
  useEffect(() => { heading.current?.focus({preventScroll:true}); }, [index]);
  useEffect(() => {
    const poses = ['maryam-walking','maryam-seated-listen','maryam-seated-worried','maryam-seated-writing','sara-walking','sara-seated-listen','sara-seated-speaking','sara-seated-writing','laila-walking','laila-seated-listen','laila-seated-writing','laila-friend-walking','laila-friend-seated-listen','laila-friend-seated-writing','teacher-walking','teacher-notice','teacher-ask','teacher-listen','teacher-explain','teacher-notes'];
    for (const name of poses) {const image = new Image(); image.src = pose(name);}
    for (const name of ['empty','two','two-sara-speaking','group-concept','maryam-writing','writing','teacher-listening','teacher-maryam-writing']) { const seating = new Image(); seating.src = `/lesson-three/seating/${name}.webp`; }
    for (const name of ['notice','listen','ask','explain','notes']) { const teacher = new Image(); teacher.src = `/lesson-three/teacher-near/${name}.webp`; }
  }, []);
  useEffect(() => {
    const onKey = (event:KeyboardEvent) => {
      if (document.querySelector('[role=dialog], dialog[open]') || (event.target as HTMLElement | null)?.closest('input, textarea, select, [contenteditable]')) return;
      if (event.key === 'ArrowLeft') { event.preventDefault(); goTo(index+1); }
      else if (event.key === 'ArrowRight') { event.preventDefault(); goTo(index-1); }
      else if (event.key === 'Home') { event.preventDefault(); goTo(0); }
      else if (event.key === 'End') { event.preventDefault(); goTo(LIBRARY_STORY.length-1); }
    };
    window.addEventListener('keydown',onKey); return () => window.removeEventListener('keydown',onKey);
  },[goTo,index]);
  if (entering) return <LibraryEntry onFinish={finishEntry} />;
  return <main className="library-lesson" dir="rtl" aria-label="الحصة الثالثة: أرى من أتحدث إليه">
    <div className="library-top">
      <button type="button" onClick={onBack}><Icon name="back" size={18} /> العودة إلى رحلتي</button>
      {mode === 'review' && <span>وضع المراجعة</span>}
      <button type="button" onClick={onPickSpeaker}><Icon name="wheel" size={18} /> مَن يتحدث؟</button>
    </div>
    <section className={`library-stage${scene.phase === 'classroom' ? ' is-classroom' : ''}${thoughtScene ? ' is-thought' : ''}`} aria-label={`المشهد ${index+1} من ${LIBRARY_STORY.length}: ${scene.title}`}
      onTouchStart={event => {const p=event.changedTouches[0]; gesture.current={x:p.clientX,y:p.clientY};}}
      onTouchEnd={event => {const p=event.changedTouches[0], start=gesture.current; gesture.current=null; if (start && !(event.target as HTMLElement).closest('input,textarea,button') && Math.abs(p.clientX-start.x)>=48 && Math.abs(p.clientX-start.x)>Math.abs(p.clientY-start.y)*1.2) goTo(index+(p.clientX<start.x ? 1 : -1));}}
      onTouchCancel={() => {gesture.current=null;}}>
      {scene.phase === 'classroom' ? <div className="library-classroom-scene" aria-hidden="true">
        <img className="library-class-teacher" src={pose('teacher-classroom')} alt="" />
      </div> : thoughtScene ? <div className={`library-thought${scene.activity ? ' has-questions' : ''}${scene.question ? ' is-single-question' : ''}`}>
        {scene.question && <h1 ref={heading} tabIndex={-1} className="sr-only">{scene.title}</h1>}
        <div className="library-standing-teacher library-thought-teacher" data-person="teacher" aria-hidden="true"><img src="/lesson-three/teacher-near/ask.webp" alt="" /></div>
        <div className="library-thought-words" aria-label={scene.activity ? 'أسئلة عن الهواية' : 'سؤال الأستاذ'}>
          <span className="library-thought-label">✦ نفكّر في الأسئلة</span>
          {scene.question ? <p className="library-thought-question">{scene.question}</p> : <ul className="library-thought-list">{QUESTIONS.map(question => <li key={question}>{question}</li>)}</ul>}
        </div>
      </div> : <div className="library-art"><People scene={scene} /></div>}
      {!scene.question && <article className={`library-card${scene.activity ? ' has-activity' : ''}`}>
        <p className="library-eyebrow">✦ الحصة الثالثة · {scene.phase === 'classroom' ? 'القسم' : 'المكتبة'}</p>
        <h1 ref={heading} tabIndex={-1}>{scene.title}</h1>
        <span className="library-speaker">{scene.speaker}</span>
        <p className="library-dialogue">{scene.text}</p>
        {scene.notes && <div className="library-notes" aria-label="كلمات مريم لتذكّر أفكارها">{scene.notes.map(note => <span key={note}>{note}</span>)}</div>}
        {scene.activity && <div className="library-activity">
          <p>الكتابة اختيارية وتبقى هنا أثناء الدرس.</p>
          <div className="library-questions">{QUESTIONS.map((question,i) => <label key={question}>{question}<input value={answers[i]} maxLength={80} onChange={e => setAnswers(previous => previous.map((answer,n) => n === i ? e.target.value : answer))} /></label>)}</div>
        </div>}
        {scene.answerReview && answers.some(answer => answer.trim()) && <section className="library-answer-review" aria-label="كلماتك عن هوايتك">{answers.map((answer,i) => answer.trim() && <p key={QUESTIONS[i]}><strong>{QUESTIONS[i]}</strong> {answer}</p>)}</section>}
        {scene.finale && <>{mode === 'review' ? <><p className="library-review-note">هذه مراجعة ولا تغيّر تقدّم الرحلة.</p><button type="button" className="library-finish" onClick={onBack}>العودة إلى رحلتي</button></> : <button type="button" className="library-finish" onClick={onComplete}>إنهاء الحصة ✓</button>}</>}
      </article>}
    </section>
    <nav className="library-nav" aria-label="التنقّل بين مشاهد الحصة">
      <button type="button" disabled={index===0} onClick={() => goTo(index-1)}><Icon name="chevron-right" size={18}/> السابق</button>
      <span><bdi>المشهد {index+1} من {LIBRARY_STORY.length}</bdi></span>
      <button type="button" disabled={index===LIBRARY_STORY.length-1} onClick={() => goTo(index+1)}>التالي <Icon name="chevron-left" size={18}/></button>
    </nav>
  </main>;
}
