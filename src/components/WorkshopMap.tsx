import { useState } from "react";
import "./WorkshopMap.css";
import "./WorkshopScenes.css";

type Stop = { id: number; day: number; title: string; skill: string; minutes: number; games: { name: string; minutes: number }[]; note: string; pose?: string; arrival?: string; interior?: string };
const stops: Stop[] = [
  { id: 1, day: 1, title: "قواعدنا وإشاراتنا", skill: "النظام والإشارات", minutes: 12, games: [{ name: "الإشارات", minutes: 4 }, { name: "البروفة", minutes: 5 }, { name: "كلمة اليوم", minutes: 3 }], note: "يتعرّف الطفل كيف يدخل ويقف ويتكلم ويخرج؛ ويتدرّب على النظام والأمان من دون مقاطعة.", pose: "/characters/workshop/station-01-signals.png", arrival: "/characters/workshop/scenes/station-01-arrival.png", interior: "/characters/workshop/scenes/station-01-interior.png" },
  { id: 2, day: 1, title: "أسمع قبل أن أتكلم", skill: "الإصغاء", minutes: 13, games: [{ name: "أحمر / أخضر", minutes: 4 }, { name: "ماذا سمعت؟", minutes: 5 }, { name: "رفع الأصابع", minutes: 4 }], note: "ينصت الطفل لمن أمامه وينتظر دوره، ويتدرّب على الإصغاء والانتباه.", pose: "/characters/workshop/station-02-listening.png", arrival: "/characters/workshop/scenes/station-02-arrival.png", interior: "/characters/workshop/scenes/station-02-interior.png" },
  { id: 3, day: 1, title: "أقف وأتكلم", skill: "الوقوف والكلام", minutes: 15, games: [{ name: "كرسي المحدث", minutes: 5 }, { name: "عين في عين", minutes: 4 }, { name: "تمثال المحدث", minutes: 3 }, { name: "سحب البطاقة", minutes: 3 }], note: "يتكلم الطفل واقفاً أمام المجموعة بصوت مسموع، ويبدأ بثقة.", pose: "/characters/workshop/station-03-speaking.png", arrival: "/characters/workshop/scenes/station-03-arrival.png", interior: "/characters/workshop/scenes/station-03-interior.png" },
  { id: 4, day: 1, title: "جملتي تصبح أطول", skill: "طول الجملة", minutes: 16, games: [{ name: "لماذا؟ لماذا؟", minutes: 4 }, { name: "مثال من حياتك", minutes: 4 }, { name: "سؤال واحد لكل واحد", minutes: 4 }, { name: "الجملة الواحدة", minutes: 4 }], note: "يوسّع الطفل جملته بـ«لأن» ومثال واحد، ويتدرّب على التوسيع والتفصيل.", pose: "/characters/workshop/station-04-sentence.png", arrival: "/characters/workshop/scenes/station-04-arrival.png", interior: "/characters/workshop/scenes/station-04-interior.png" },
  { id: 5, day: 2, title: "أرتّب كلامي", skill: "الترتيب", minutes: 17, games: [{ name: "3 صور = قصة", minutes: 5 }, { name: "قطار الحديث", minutes: 4 }, { name: "المقدمة والنهاية", minutes: 5 }, { name: "الخبر السريع", minutes: 3 }], note: "يقول الطفل بداية ووسطاً ونهاية واضحة، ويتدرّب على البنية والترتيب.", pose: "/characters/workshop/station-05-order.png", arrival: "/characters/workshop/scenes/station-05-arrival.png", interior: "/characters/workshop/scenes/station-05-interior.png" },
  { id: 6, day: 2, title: "أُسمع بوضوح", skill: "وضوح الصوت", minutes: 15, games: [{ name: "بطيء ثم سريع", minutes: 4 }, { name: "الصوت المتدرج", minutes: 4 }, { name: "وقفة المحدث", minutes: 3 }, { name: "كرسي المذيع", minutes: 4 }], note: "يضبط الطفل سرعته وصوته ووقفته حتى يُفهم من آخر الصف.", pose: "/characters/workshop/station-06-voice.png", arrival: "/characters/workshop/scenes/station-06-arrival.png", interior: "/characters/workshop/scenes/station-06-interior.png" },
  { id: 7, day: 2, title: "جسدي يتكلم", skill: "لغة الجسد", minutes: 11, games: [{ name: "المرآة", minutes: 4 }, { name: "الأستاذة تقول", minutes: 3 }, { name: "عرّف زميلك", minutes: 4 }], note: "ينظر الطفل في العين ويثبت جسده أثناء الكلام، ويتدرّب على التواصل البصري.", pose: "/characters/workshop/station-07-body-language.png", arrival: "/characters/workshop/scenes/station-07-arrival.png", interior: "/characters/workshop/scenes/station-07-interior.png" },
  { id: 8, day: 2, title: "أنا أسأل أيضاً", skill: "طرح السؤال", minutes: 20, games: [{ name: "الأسئلة الخاطفة", minutes: 4 }, { name: "سؤال الجمهور", minutes: 4 }, { name: "نعم/لا ممنوعة", minutes: 3 }, { name: "السؤال المخفي", minutes: 3 }, { name: "اسألني ما شئت", minutes: 3 }, { name: "المكالمة الهاتفية", minutes: 3 }], note: "يصوغ الطفل سؤالاً واضحاً ويطرحه، ويتدرّب على إدارة الحوار.", pose: "/characters/workshop/station-08-question.png", arrival: "/characters/workshop/scenes/station-08-arrival.png", interior: "/characters/workshop/scenes/station-08-interior.png" },
  { id: 9, day: 3, title: "أصف وأتخيّل", skill: "الوصف والتخيل", minutes: 17, games: [{ name: "صف دون أن تسمي", minutes: 4 }, { name: "وصف بالعكس", minutes: 3 }, { name: "جملة بلونين", minutes: 3 }, { name: "الحقيبة السحرية", minutes: 4 }, { name: "لو كنت…", minutes: 3 }], note: "يصف الطفل شيئاً بكلماته من دون تسميته، ويستخدم اللغة الوصفية والخيال.", pose: "/characters/workshop/station-09-imagination.png", arrival: "/characters/workshop/scenes/station-09-arrival.png", interior: "/characters/workshop/scenes/station-09-interior.png" },
  { id: 10, day: 3, title: "أواجه السؤال الصعب", skill: "الأسئلة الصعبة", minutes: 18, games: [{ name: "3 ثوانٍ", minutes: 3 }, { name: "السؤال المفاجئ", minutes: 3 }, { name: "هل توضح؟", minutes: 4 }, { name: "البطاقة السوداء", minutes: 4 }, { name: "المقابلة الصحفية", minutes: 4 }], note: "يواجه الطفل سؤالاً غير متوقع بهدوء، من دون خوف أو صمت طويل.", pose: "/characters/workshop/station-10-challenge.png", arrival: "/characters/workshop/scenes/station-10-arrival.png", interior: "/characters/workshop/scenes/station-10-interior.png" },
  { id: 11, day: 3, title: "أدائي النهائي", skill: "الأداء الكامل", minutes: 16, games: [{ name: "ماذا لو…", minutes: 4 }, { name: "قصة من بطاقتين", minutes: 5 }, { name: "البروفة", minutes: 4 }, { name: "كرسي المحدث", minutes: 3 }], note: "يقدم الطفل كلاماً كاملاً أمام الجمهور: دخول، وقفة، بداية، وسط، نهاية.", pose: "/characters/workshop/station-11-performance.png", arrival: "/characters/workshop/scenes/station-11-arrival.png", interior: "/characters/workshop/scenes/station-11-interior.png" },
];
const dayNames = ["اليوم الأول", "اليوم الثاني", "اليوم الثالث"];
const dayColors = ["mint", "coral", "lilac"];

export function WorkshopMap() {
  const [day, setDay] = useState(1);
  const [selected, setSelected] = useState(1);
  const [sceneOpen, setSceneOpen] = useState(false);
  const [sceneStep, setSceneStep] = useState<"arrival" | "interior">("arrival");
  const [zoom, setZoom] = useState(1);
  const active = stops[selected - 1];
  const dayStops = stops.filter((stop) => stop.day === day);
  const chooseDay = (value: number) => { setDay(value); setSelected(stops.find((stop) => stop.day === value)!.id); };
  return <main className="workshop-page" dir="rtl">
    <header className="workshop-hud">
      <a className="workshop-back" href="#/map" aria-label="العودة إلى عالم المتحدث الصغير">↩ <span>العودة إلى عالم المتحدث الصغير</span></a>
      <div className="workshop-brand"><span aria-hidden="true">✦</span><div><strong>دائرة السؤال</strong><small>حيّ الورشة · رحلة مستقلة</small></div></div>
      <nav className="workshop-days" aria-label="أيام الورشة">{dayNames.map((name, index) => <button key={name} className={`day-pill ${day === index + 1 ? "selected" : ""} ${dayColors[index]}`} aria-pressed={day === index + 1} onClick={() => chooseDay(index + 1)}><span className="day-number">٠{index + 1}</span><span>{name}</span><small>{index === 0 ? "٤ حلقات" : index === 1 ? "٤ حلقات" : "٣ حلقات"}</small></button>)}</nav>
    </header>

    <section className={`workshop-map ${dayColors[day - 1]}`} aria-label={`${dayNames[day - 1]}: خريطة حيّ الورشة`}>
      <div className="workshop-map-world" style={{ transform: `scale(${zoom})` }}>
        <img className="workshop-map-art" src="/city/workshop-city-map.png" alt="" aria-hidden="true" />
        <div className="workshop-neighborhood-title"><strong>{day === 1 ? "حيّ البدايات" : day === 2 ? "حيّ الصوت والحضور" : "ساحة الأداء الكبير"}</strong><small>{day === 3 ? "نصل إلى العرض الأمامي" : "اختر محطة لتستكشفها"}</small></div>
        <div className="workshop-stops">{dayStops.map((stop, index) => <div key={stop.id} className={`workshop-stop-wrap stop-${index + 1} ${selected === stop.id ? "active" : ""}`}>
          <button className="workshop-stop" type="button" onClick={() => setSelected(stop.id)} aria-pressed={selected === stop.id} aria-label={`الحلقة ${stop.id}: ${stop.title}`}>
            <span className="stop-icon" aria-hidden="true">{["✦", "♫", "☏", "➜", "⌁", "◖", "◉", "?", "☁", "!", "★"][stop.id - 1]}</span>
            <span className="stop-num">{String(stop.id).padStart(2,"0")}</span>
          </button>
          <span className="stop-label">{stop.skill}</span>
        </div>)}</div>
        <p className="map-caption">اسحب الخريطة لاستكشاف الحي · اختر دائرة محطة لعرض تفاصيلها</p>
      </div>
    </section>

    <div className="workshop-zoom" role="group" aria-label="تقريب خريطة الورشة وإبعادها">
      <button type="button" aria-label="تقريب الخريطة" onClick={() => setZoom((value) => Math.min(1.5, +(value + 0.1).toFixed(1)))} disabled={zoom >= 1.5}>＋</button>
      <output>{Math.round(zoom * 100)}٪</output>
      <button type="button" aria-label="إبعاد الخريطة" onClick={() => setZoom((value) => Math.max(1, +(value - 0.1).toFixed(1)))} disabled={zoom <= 1}>−</button>
    </div>

    <section className="workshop-current-card" aria-live="polite" aria-label="تفاصيل المحطة المحددة">
      <div className="current-station-number">{String(active.id).padStart(2,"0")}</div>
      {active.pose && <img className="station-hero-pose" src={active.pose} alt="" />}
      <div className="current-station-copy"><span>{dayNames[active.day - 1]} · {active.skill} · {active.minutes} دقيقة</span><h1>{active.title}</h1><p>{active.note}</p>
        <ul className="episode-games" aria-label="ألعاب الحلقة">{active.games.map((game) => <li key={game.name}>{game.name}<small>{game.minutes} د</small></li>)}</ul>
      </div>
      {active.arrival && active.interior && <button className="visit-station" type="button" onClick={() => { setSceneStep("arrival"); setSceneOpen(true); }}>ادخل المحطة <span aria-hidden="true">←</span></button>}
    </section>

    <footer className="workshop-bottom-bar"><div><strong>{dayNames[day - 1]}</strong><span>{dayStops.length} محطات · من ٣ أيام</span></div><div className="workshop-progress-dots" aria-label={`اليوم ${day} من ٣`}>{dayNames.map((name, index) => <span key={name} className={index < day ? "done" : ""} />)}</div><p>كل حلقة تنتهي بـ <b>نجمة + خطوة واحدة</b></p></footer>

    {sceneOpen && active.arrival && active.interior && <div className="station-scene-backdrop" role="presentation" onClick={() => setSceneOpen(false)}><section className="station-scene-dialog" role="dialog" aria-modal="true" aria-labelledby="station-scene-title" onClick={(event) => event.stopPropagation()}><header><div><span>{sceneStep === "arrival" ? "على الطريق إلى المحطة" : "داخل المحطة"}</span><h2 id="station-scene-title">{active.skill}</h2></div><button type="button" className="scene-close" onClick={() => setSceneOpen(false)} aria-label="إغلاق">×</button></header><img src={sceneStep === "arrival" ? active.arrival : active.interior ?? active.arrival} alt={`${sceneStep === "arrival" ? "مشهد الوصول إلى" : "مشهد داخل"} محطة ${active.skill}`} /><footer><div className="scene-steps"><button type="button" className={sceneStep === "arrival" ? "chosen" : ""} onClick={() => setSceneStep("arrival")}>الوصول</button><button type="button" className={sceneStep === "interior" ? "chosen" : ""} onClick={() => active.interior && setSceneStep("interior")} disabled={!active.interior}>داخل المحطة</button></div><button type="button" className="scene-next" onClick={() => active.interior ? sceneStep === "arrival" ? setSceneStep("interior") : setSceneOpen(false) : setSceneOpen(false)}>{active.interior ? sceneStep === "arrival" ? "ادخل المحطة ←" : "العودة للخريطة" : "العودة للخريطة"}</button></footer></section></div>}
  </main>;
}
