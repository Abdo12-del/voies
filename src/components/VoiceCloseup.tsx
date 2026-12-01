type VoicePart = 'air' | 'folds' | 'mouth';

type Props = { pose: 'explaining' | 'throat'; part: VoicePart };

/** A symbolic, static teaching aid. The classroom teacher supplies the spoken model. */
export function VoiceCloseup({ pose, part }: Props) {
  return <div className="voice-closeup">
    <img className="voice-closeup-portrait" src={`/lesson-four/hadi-close-${pose}.webp`} alt="هادي يشرح تكوّن الصوت" />
    <figure className="voice-diagram" aria-label="رسم توضيحي مبسّط: يخرج الهواء من الرئتين، وتهتز الطيّتان الصوتيتان في الحنجرة عند إصدار صوت مثل مم، ثم يساعد الفم على تشكيل الكلام">
      <figcaption>كيف يتكوّن صوتنا؟</figcaption>
      <div className="voice-diagram-flow">
        <div className={`voice-diagram-step ${part==='air' ? 'is-current' : ''}`}>
          <svg viewBox="0 0 72 58" aria-hidden="true"><path d="M36 5v18M36 22l-9-7M36 22l9-7" fill="none" stroke="#644d51" strokeWidth="4" strokeLinecap="round"/><path d="M25 16C17 16 10 29 10 43c0 8 5 11 13 8l9-4V25c0-5-3-9-7-9ZM47 16c8 0 15 13 15 27 0 8-5 11-13 8l-9-4V25c0-5 3-9 7-9Z" fill="#e5a5a0" stroke="#87535b" strokeWidth="2"/></svg>
          <span>الهواء من الرئتين</span>
        </div>
        <span className="voice-flow-arrow" aria-hidden="true">←</span>
        <div className={`voice-diagram-step ${part==='folds' ? 'is-current' : ''}`}>
          <svg viewBox="0 0 72 58" aria-hidden="true"><ellipse cx="36" cy="29" rx="27" ry="24" fill="#f5dfd1" stroke="#87535b" strokeWidth="2"/><path d="M17 14Q27 18 34 29Q27 40 17 44Q24 29 17 14ZM55 14Q45 18 38 29Q45 40 55 44Q48 29 55 14Z" fill="#d98586" stroke="#87535b" strokeWidth="2"/><path d="M36 23v12" stroke="#87535b" strokeWidth="1.5" strokeDasharray="2 2"/></svg>
          <span>الطيّتان الصوتيتان في الحنجرة</span>
        </div>
        <span className="voice-flow-arrow" aria-hidden="true">←</span>
        <div className={`voice-diagram-step ${part==='mouth' ? 'is-current' : ''}`}>
          <svg viewBox="0 0 72 58" aria-hidden="true"><path d="M7 29Q20 10 36 22Q52 10 65 29Q51 48 36 39Q21 48 7 29Z" fill="#c8797b" stroke="#87535b" strokeWidth="2"/><path d="M14 29Q36 34 58 29" fill="none" stroke="#fff7ef" strokeWidth="4" strokeLinecap="round"/></svg>
          <span>الفم واللسان والشفتان</span>
        </div>
      </div>
      <p>رسم رمزي مبسّط؛ الطيّتان من أعلى.</p>
    </figure>
  </div>;
}
