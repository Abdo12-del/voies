import { useState } from "react";
import { Modal } from "./Modal";
import "./WorkshopMap.css";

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
const stationOneJourney = [
  "/characters/workshop/scenes/station-01-approach.png",
  "/characters/workshop/scenes/station-01-threshold.png",
  "/characters/workshop/scenes/station-01-interior.png",
  "/characters/workshop/scenes/station-01-inside-room.png",
] as const;
const stationTwoJourney = [
  "/characters/workshop/scenes/station-02-approach.png",
  "/characters/workshop/scenes/station-02-threshold.png",
  "/characters/workshop/scenes/station-02-interior-no-seating.png",
] as const;
const stationOneStory: { speaker: string; poses: string[]; text: string }[] = [
  { speaker: "الصديقة الأولى", poses: ["friend-one-asks"], text: "وصلنا إلى المحطة! كيف ندخل ونبدأ؟" },
  { speaker: "الصديق", poses: ["friend-two-signals"], text: "ندخل بهدوء ونقف في مكاننا، ثم ننتظر إشارة البدء." },
  { speaker: "الصديقة الثانية", poses: ["friend-three-asks"], text: "وعندما تأتي الإشارة، كيف أتكلم؟" },
  { speaker: "الصديق", poses: ["friend-two-speaks"], text: "أقف بثبات، وأتكلم بوضوح، وأستخدم إشارة المحطة." },
  { speaker: "الصديقة الأولى", poses: ["friend-one-asks"], text: "وماذا أفعل إذا كان صديقي يتكلم؟" },
  { speaker: "الصديقة الثانية", poses: ["friend-three-listens"], text: "أستمع إليه ولا أقاطعه، ثم أنتظر دوري." },
  { speaker: "الصديق", poses: ["friend-two-exits"], text: "وعندما تنتهي البروفة، نخرج بهدوء ونترك المكان مرتبًا." },
  { speaker: "الأصدقاء", poses: ["friend-one-listens", "friend-two-signals", "friend-three-listens"], text: "هيا نجرّب الإشارات، ثم نؤدي البروفة ونختار كلمة اليوم!" },
  { speaker: "الأصدقاء", poses: ["friend-one-listens", "friend-two-signals", "friend-three-listens"], text: "تعلّمنا أن ندخل ونقف ونتكلم ونخرج بأمان، ونترك لكل واحد دوره." },
];
const stationTwoCharacterOrder = ["friend-three", "friend-two", "friend-one"];
const stationTwoPoseOrder = (pose: string) => stationTwoCharacterOrder.findIndex((character) => pose.replace("mirror:", "").startsWith(character));
const stationTwoStory: { speaker: string; poses: string[]; text: string }[] = [
  { speaker: "الصديقة الأولى", poses: ["friend-one-seated-speaks", "friend-two-seated-listens", "friend-three-seated-listens"], text: "كيف أُظهر لصديقي أنني أستمع إليه حقًا؟" },
  { speaker: "الصديق", poses: ["friend-one-seated-listens", "friend-three-seated-listens", "friend-two-seated-speaks"], text: "أنظر إلى المتحدث بهدوء، وأتركه يكمل فكرته، ولا أقاطعه." },
  { speaker: "الصديق", poses: ["friend-one-seated-listens", "friend-three-seated-listens", "friend-two-seated-speaks"], text: "سأحكي لكم: رأيت عصفورًا يبني عشه قرب نافذتنا." },
  { speaker: "الصديقة الأولى", poses: ["friend-three-seated-listens", "friend-two-seated-listens", "friend-one-seated-speaks"], text: "سمعتك تقول إن العصفور يبني عشه قرب النافذة. هل فهمت كلامك؟" },
  { speaker: "الصديق", poses: ["friend-three-seated-listens", "friend-one-seated-listens", "friend-two-seated-speaks"], text: "نعم، فهمتني لأنك انتظرت حتى أنهي كلامي. شكرًا لإصغائك!" },
  { speaker: "الصديقة الثانية", poses: ["mirror:friend-two-seated-listens", "friend-one-seated-listens", "friend-three-seated-speaks"], text: "وأنا سمعت حفيف الأوراق بعد المطر. الآن جاء دوري لأحكي لكم." },
  { speaker: "الصديقة الأولى", poses: ["friend-three-seated-listens", "friend-two-seated-listens", "friend-one-seated-speaks"], text: "تعلمت أن أنظر وأصغي حتى النهاية، ثم أقول ما فهمته وأسأل بلطف." },
];

export function WorkshopMap() {
  const [day, setDay] = useState(1);
  const [selected, setSelected] = useState(1);
  const [stationOpen, setStationOpen] = useState(false);
  const [journeyActive, setJourneyActive] = useState(false);
  const [journeyArrived, setJourneyArrived] = useState(false);
  const [journeyStation, setJourneyStation] = useState<1 | 2>(1);
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const active = stops[selected - 1];
  const dayStops = stops.filter((stop) => stop.day === day);
  const chooseDay = (value: number) => { setDay(value); setSelected(stops.find((stop) => stop.day === value)!.id); };
  const startJourney = (station: 1 | 2) => {
    setJourneyStation(station);
    setDialogueIndex(0);
    setJourneyArrived(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setJourneyActive(true);
  };
  const journeyFrames = journeyStation === 1 ? stationOneJourney : stationTwoJourney;
  const activeStory = journeyStation === 1 ? stationOneStory : stationTwoStory;
  const storyBeat = activeStory[dialogueIndex];
  const isLastStoryBeat = dialogueIndex === activeStory.length - 1;
  const finishJourney = () => {
    setJourneyActive(false);
    setJourneyArrived(false);
    setDialogueIndex(0);
  };
  const selectStop = (stopId: number) => {
    setSelected(stopId);
    if (stopId === 1 || stopId === 2) startJourney(stopId);
  };
  return <main className={`workshop-page ${journeyActive ? "journey-active" : ""}`} dir="rtl">
    <header className="workshop-hud">
      <a className="workshop-back" href="#/map" aria-label="العودة إلى عالم المتحدث الصغير">↩ <span>العودة إلى عالم المتحدث الصغير</span></a>
      <div className="workshop-brand"><span aria-hidden="true">✦</span><div><strong>دائرة السؤال</strong><small>حيّ الورشة · رحلة مستقلة</small></div></div>
      <nav className="workshop-days" aria-label="أيام الورشة">{dayNames.map((name, index) => <button key={name} className={`day-pill ${day === index + 1 ? "selected" : ""} ${dayColors[index]}`} aria-pressed={day === index + 1} onClick={() => chooseDay(index + 1)}><span className="day-number">٠{index + 1}</span><span>{name}</span><small>{index === 0 ? "٤ حلقات" : index === 1 ? "٤ حلقات" : "٣ حلقات"}</small></button>)}</nav>
    </header>

    <section className={`workshop-map ${dayColors[day - 1]}`} aria-label={`${dayNames[day - 1]}: خريطة حيّ الورشة`}>
      <div className="workshop-map-world" style={{ transform: journeyActive ? "scale(1.8)" : `scale(${zoom})`, transformOrigin: journeyActive ? (journeyStation === 1 ? "10% 72%" : "25% 46%") : "center" }}>
        <img className="workshop-map-art" src="/city/workshop-city-map-station01.png" alt="" aria-hidden="true" />
        <div className="workshop-neighborhood-title"><strong>{day === 1 ? "حيّ البدايات" : day === 2 ? "حيّ الصوت والحضور" : "ساحة الأداء الكبير"}</strong><small>{day === 3 ? "نصل إلى العرض الأمامي" : "اختر محطة لتستكشفها"}</small></div>
        <div className="workshop-stops">{dayStops.map((stop, index) => <div key={stop.id} className={`workshop-stop-wrap stop-${index + 1} ${selected === stop.id ? "active" : ""}`}>
          <button className="workshop-stop" type="button" onClick={() => selectStop(stop.id)} aria-pressed={selected === stop.id} aria-label={`الحلقة ${stop.id}: ${stop.title}`}>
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
      <div className="current-station-copy"><span>{dayNames[active.day - 1]} · {active.skill} · {active.minutes} دقيقة</span><h1>{active.title}</h1></div>
      <button className="visit-station" type="button" onClick={() => active.id === 1 || active.id === 2 ? startJourney(active.id) : setStationOpen(true)}>ادخل المحطة <span aria-hidden="true">←</span></button>
    </section>

    <footer className="workshop-bottom-bar"><div><strong>{dayNames[day - 1]}</strong><span>{dayStops.length} محطات · من ٣ أيام</span></div><div className="workshop-progress-dots" aria-label={`اليوم ${day} من ٣`}>{dayNames.map((name, index) => <span key={name} className={index < day ? "done" : ""} />)}</div><p>كل حلقة تنتهي بـ <b>نجمة + خطوة واحدة</b></p></footer>

    {journeyActive && <div className={`workshop-entry-scene station-${journeyStation} ${journeyArrived ? "arrived" : ""}`} role="dialog" aria-modal="true" aria-labelledby="workshop-entry-title">
      {journeyFrames.map((src, index) => <img key={src} src={src} alt="" className={`workshop-entry-frame workshop-entry-frame-${index + 1}`} onAnimationEnd={index === journeyFrames.length - 1 ? () => setJourneyArrived(true) : undefined} />)}
      {journeyArrived && <>
        <div className={`workshop-entry-characters ${journeyStation === 2 ? "is-seated" : storyBeat.poses.length === 1 ? "is-solo" : "is-ensemble"}`} aria-hidden="true">
          {(journeyStation === 2 ? [...storyBeat.poses].sort((a, b) => stationTwoPoseOrder(a) - stationTwoPoseOrder(b)) : storyBeat.poses).map((pose) => {
            const mirrored = pose.startsWith("mirror:");
            const asset = mirrored ? pose.slice("mirror:".length) : pose;
            const sceneAsset = journeyStation === 2
              ? asset.replace("-seated-speaks", "-on-sofa").replace("-seated-listens", "-on-sofa-listens")
              : asset;
            return <img key={pose} className={mirrored ? "is-mirrored" : ""} src={`/characters/workshop/arrival/poses/${sceneAsset}.png`} alt="" />;
          })}
        </div>
        <section className="workshop-story-card" aria-labelledby="workshop-entry-title" aria-live="polite">
          <div className="workshop-story-heading"><span>{journeyStation === 1 ? "المحطة ١ · قواعدنا وإشاراتنا" : "المحطة ٢ · أسمع قبل أن أتكلم"}</span><span>المشهد {dialogueIndex + 1} من {activeStory.length}</span></div>
          <h1 id="workshop-entry-title">{storyBeat.speaker}</h1>
          <p>{storyBeat.text}</p>
          <nav className="workshop-story-nav" aria-label="التنقل بين مشاهد القصة">
            <button type="button" onClick={() => setDialogueIndex((index) => Math.max(0, index - 1))} disabled={dialogueIndex === 0}>السابق</button>
            {isLastStoryBeat
              ? <button type="button" onClick={finishJourney}>العودة إلى الخريطة</button>
              : <button type="button" onClick={() => setDialogueIndex((index) => Math.min(activeStory.length - 1, index + 1))}>التالي</button>}
          </nav>
        </section>
      </>}
      {!journeyArrived && <div className="workshop-entry-caption" role="status">
        <span id="workshop-entry-title">{journeyStation === 1 ? "في الطريق إلى محطة النظام والإشارات" : "في الطريق إلى قاعة الإصغاء"}</span>
        <button type="button" onClick={() => setJourneyArrived(true)}>تخطّي إلى الوصول</button>
      </div>}
    </div>}

    <Modal open={stationOpen} onClose={() => setStationOpen(false)} labelledBy="workshop-station-title" className="station-sheet">
      <span className="dialog-emblem" aria-hidden="true">✦</span>
      <span className="eyebrow">الحلقة {active.id} · {dayNames[active.day - 1]} · {active.minutes} دقيقة</span>
      <h2 id="workshop-station-title">{active.title}</h2>
      <p className="muted">{active.note}</p>
      <button type="button" className="btn btn-primary" onClick={() => setStationOpen(false)}>العودة إلى الخريطة</button>
    </Modal>
  </main>;
}
