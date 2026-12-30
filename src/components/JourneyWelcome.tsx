import { lazy, Suspense, useEffect, useState, type CSSProperties } from "react";
import { DEFAULT_DESTINATION, WORLD_DESTINATIONS } from "../data/world";
import { Modal } from "./Modal";
import { WordHunterGame } from "./WordHunterGame";
import "./JourneyWelcome.css";
import "./ClassroomCharter.css";

const InteractivePlanet = lazy(() => import("./InteractivePlanet").then((module) => ({ default: module.InteractivePlanet })));
const OLD_NEIGHBORHOOD_FRAMES = [null, "/world/flight-continent.webp", "/world/flight-valley.webp", "/world/flight-outskirts.webp", "/world/flight-approach.webp", "/world/flight-city.webp", "/city/city-map.webp"] as const;
const WORKSHOP_FRAMES = [null, "/world/workshop-overhead-region.png", "/world/workshop-overhead-district.png", "/world/workshop-overhead-approach.png", "/city/workshop-city-map.png"] as const;

interface Props {
  onStart: (destinationId?: string) => void;
  exiting?: boolean;
}

/** Explore the fictional planet, then fly from its active marker into the illustrated neighborhood map. */
export function JourneyWelcome({ onStart, exiting = false }: Props) {
  const [zooming, setZooming] = useState(exiting);
  const [flightStage, setFlightStage] = useState(exiting ? 6 : 0);
  const [flightImageLoaded, setFlightImageLoaded] = useState(exiting);
  const [zoomLevel, setZoomLevel] = useState(0);
  const [flightOrigin, setFlightOrigin] = useState<[number, number]>([50, 51]);
  const [selectedDestinationId, setSelectedDestinationId] = useState(DEFAULT_DESTINATION.id);
  const [charterOpen, setCharterOpen] = useState(false);
  const [gamesOpen, setGamesOpen] = useState(false);
  const [wordHunterOpen, setWordHunterOpen] = useState(false);
  const selectedDestination = WORLD_DESTINATIONS.find((item) => item.id === selectedDestinationId) ?? DEFAULT_DESTINATION;
  const isWorkshopFlight = selectedDestination.mapId === "question-workshop";
  const flightFrames = isWorkshopFlight ? WORKSHOP_FRAMES : OLD_NEIGHBORHOOD_FRAMES;
  const flightStageClass = isWorkshopFlight
    ? ({ 1: "is-flight-continent", 2: "is-flight-valley", 3: "is-flight-outskirts", 4: "is-flight-neighborhood" } as Record<number, string>)[flightStage] ?? ""
    : ({ 1: "is-flight-continent", 2: "is-flight-valley", 3: "is-flight-outskirts", 4: "is-flight-approach", 5: "is-flight-city", 6: "is-flight-neighborhood" } as Record<number, string>)[flightStage] ?? "";
  const currentFlightFrame = flightFrames[flightStage];
  const previousFlightFrame = flightStage > 1 ? flightFrames[flightStage - 1] : null;

  useEffect(() => {
    if (exiting) return;
    for (const frame of [...OLD_NEIGHBORHOOD_FRAMES.slice(1), ...WORKSHOP_FRAMES.slice(1)]) {
      if (!frame) continue;
      const preload = new Image();
      preload.src = frame;
    }
  }, [exiting]);

  useEffect(() => {
    if (exiting || !zooming) return;
    setFlightImageLoaded(false);
    setFlightStage(0);
    const timers = isWorkshopFlight
      ? [
          window.setTimeout(() => { setFlightImageLoaded(false); setFlightStage(1); }, 220),
          window.setTimeout(() => setFlightStage(2), 920),
          window.setTimeout(() => setFlightStage(3), 1620),
          window.setTimeout(() => setFlightStage(4), 2320),
          window.setTimeout(() => onStart(selectedDestinationId), 3100),
        ]
      : [
          window.setTimeout(() => { setFlightImageLoaded(false); setFlightStage(1); }, 220),
          window.setTimeout(() => setFlightStage(2), 820),
          window.setTimeout(() => setFlightStage(3), 1420),
          window.setTimeout(() => setFlightStage(4), 2020),
          window.setTimeout(() => setFlightStage(5), 2620),
          window.setTimeout(() => setFlightStage(6), 3220),
          window.setTimeout(() => onStart(selectedDestinationId), 3920),
        ];
    return () => timers.forEach(window.clearTimeout);
  }, [zooming, onStart, exiting, selectedDestinationId, isWorkshopFlight]);

  const chooseDestination = (id: string, screenX = window.innerWidth / 2, screenY = window.innerHeight * .51) => {
    if (zooming || exiting) return;
    setSelectedDestinationId(id);
    setFlightOrigin([screenX / window.innerWidth * 100, screenY / window.innerHeight * 100]);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { onStart(id); return; }
    setZooming(true);
  };

  return (
    <main
      className={`journey-welcome${zooming ? " is-flying" : ""}${isWorkshopFlight && zooming ? " is-overhead-flight" : ""}${flightStageClass ? ` ${flightStageClass}` : ""}${exiting ? " is-exiting" : ""}`}
      style={{ "--space-scale": 1 + zoomLevel * .14, "--flight-x": `${flightOrigin[0]}%`, "--flight-y": `${flightOrigin[1]}%` } as CSSProperties}
      aria-labelledby="journey-welcome-title"
      aria-hidden={exiting || undefined}
      ref={(element) => { if (element) element.inert = exiting; }}
    >
      <div className="planet-stars" aria-hidden="true" />
      <div className="planet-orbit planet-orbit-one" aria-hidden="true" />
      <div className="planet-orbit planet-orbit-two" aria-hidden="true" />

      <header className="journey-welcome-copy">
        <p className="journey-welcome-kicker">✦ عالمٌ نصنعه معًا</p>
        <h1 id="journey-welcome-title">رحلتي مع <span>المتحدث الصغير</span></h1>
        <p className="journey-welcome-description">اختر النقطة الذهبية للحي الذي تريد زيارته؛ لكل حيّ خريطته ورحلته المستقلة.</p>
      </header>

      <button
        type="button"
        className="planet-games-button"
        onClick={() => setGamesOpen(true)}
        disabled={zooming || exiting}
        aria-haspopup="dialog"
      >
        <span aria-hidden="true">🎮</span> الألعاب التعليمية
      </button>

      <button
        type="button"
        className="classroom-charter-button"
        onClick={() => setCharterOpen(true)}
        disabled={zooming || exiting}
        aria-haspopup="dialog"
        aria-label="افتح ميثاق أصدقائنا في الصف"
      >
        <span aria-hidden="true">✦</span> ميثاقنا
      </button>

      <div className="planet-scene" aria-label="العالم التعليمي">
        <Suspense fallback={<div className="storybook-planet interactive-planet"><div className="planet-css-fallback" aria-hidden="true"><span /><i /><b /></div></div>}>
          <InteractivePlanet
            className="storybook-planet"
            locations={WORLD_DESTINATIONS.filter((destination) => destination.available)}
            zoomLevel={zoomLevel}
            onZoomLevelChange={setZoomLevel}
            onSelect={(id, x, y) => chooseDestination(id, x, y)}
          />
        </Suspense>
      </div>

      <div className={`flight-city-map${flightStage >= 1 && flightImageLoaded ? " is-visible" : ""}${flightStage === 1 ? " is-continent" : ""}${flightStage === 2 ? " is-valley" : ""}${flightStage === 3 ? " is-outskirts" : ""}${flightStage === 4 ? " is-approach" : ""}${flightStage === 5 ? " is-city" : ""}${flightStage === 6 ? " is-neighborhood" : ""}`} aria-hidden="true">
        {previousFlightFrame && <img key={`previous-${flightStage}`} className="flight-image-previous" src={previousFlightFrame} alt="" />}
        {currentFlightFrame && <img key={`current-${flightStage}`} className="flight-image-current" src={currentFlightFrame} alt="" onLoad={() => setFlightImageLoaded(true)} onError={() => setFlightImageLoaded(false)} />}
      </div>

      <div className="planet-zoom-controls" role="group" aria-label="تقريب الكوكب وإبعاده">
        <button type="button" onClick={() => setZoomLevel((level) => Math.min(5, level + 1))} disabled={zoomLevel === 5 || zooming || exiting} aria-label="تقريب الكوكب" title="تقريب">＋</button>
        <output aria-live="polite">{100 + zoomLevel * 20}٪</output>
        <button type="button" onClick={() => setZoomLevel((level) => Math.max(0, level - 1))} disabled={zoomLevel === 0 || zooming || exiting} aria-label="إبعاد الكوكب" title="إبعاد">−</button>
      </div>

      <footer className="journey-world-controls" dir="rtl">
        <div className="journey-world-location">
          <span className="journey-world-location-kicker">اختر نقطة الوصول على الكوكب</span>
          <div className="journey-destination-options" role="group" aria-label="الأحياء المتاحة">
            {WORLD_DESTINATIONS.filter((destination) => destination.available).map((destination) => (
              <button key={destination.id} type="button" aria-pressed={selectedDestinationId === destination.id} disabled={zooming || exiting} onClick={() => setSelectedDestinationId(destination.id)}>
                <span aria-hidden="true">●</span> {destination.neighborhood}
              </button>
            ))}
          </div>
          <strong>{selectedDestination.continent} <i>←</i> {selectedDestination.city} <i>←</i> {selectedDestination.neighborhood}</strong>
        </div>
        <button className="journey-welcome-start" type="button" onClick={() => chooseDestination(selectedDestination.id)} disabled={zooming || exiting}>
          {zooming ? `نقترب من ${selectedDestination.neighborhood}…` : `افتح خريطة ${selectedDestination.neighborhood}`} <span aria-hidden="true">←</span>
        </button>
        <p className="journey-welcome-hint">اسحب لتدوير الكوكب · مرّر للتقريب · اضغط العلامة الذهبية لفتح الخريطة</p>
      </footer>

      <Modal
        open={gamesOpen}
        onClose={() => setGamesOpen(false)}
        labelledBy="planet-games-title"
        className="planet-games-dialog"
      >
        <p className="planet-games-kicker">✦ نتعلّم ونمرح</p>
        <h2 id="planet-games-title">الألعاب التعليمية</h2>
        <p className="planet-games-intro">اختر لعبة وتعلّم شيئًا جديدًا في كل جولة.</p>
        <button className="planet-game-card" type="button" onClick={() => { setGamesOpen(false); setWordHunterOpen(true); }}>
          <span className="planet-game-icon" aria-hidden="true">🦊</span>
          <span className="planet-game-copy"><strong>صيّاد الكلمات</strong><small>مرادفات · كلمات ربط ووصف · ٧ تصنيفات</small></span>
          <span className="planet-game-play">العب ←</span>
        </button>
        <div className="planet-game-coming" aria-label="ألعاب تعليمية قادمة"><span>🧩 ألعاب جديدة قريبًا</span><span>🎨 تحديات ممتعة قيد الإعداد</span></div>
      </Modal>

      <Modal
        open={charterOpen}
        onClose={() => setCharterOpen(false)}
        labelledBy="classroom-charter-title"
        className="classroom-charter-dialog"
      >
        <div className="charter-mark" aria-hidden="true">♥</div>
        <p className="charter-intro">كلماتٌ نتّفق عليها لنشعر بالأمان وننجح معًا</p>
        <h2 id="classroom-charter-title">ميثاق أصدقائنا</h2>
        <ul className="classroom-charter-verses">
          <li>نحنُ أصدقاءُ، نتعلّمُ معًا،</li>
          <li>نُصغي باحترامٍ، ونمضي سويًّا.</li>
          <li>لا نسخرُ من أحدٍ، ولا نضحكُ عليه،</li>
          <li>نشجّعُ بعضَنا؛ فكلُّنا نرتقي.</li>
        </ul>
        <p className="classroom-charter-leader">
          قائدُ المجموعة يرحّب بكلّ فكرة، ويُنصت للجميع، ويجعل لكلّ صديقٍ مكانًا وصوتًا.
        </p>
        <button type="button" className="classroom-charter-close" onClick={() => setCharterOpen(false)}>
          سأكون صديقًا مشجّعًا
        </button>
      </Modal>
      {wordHunterOpen && <WordHunterGame onClose={() => setWordHunterOpen(false)} />}
    </main>
  );
}
