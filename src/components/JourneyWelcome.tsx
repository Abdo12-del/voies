import { lazy, Suspense, useEffect, useState, type CSSProperties } from "react";
import { DEFAULT_DESTINATION, WORLD_DESTINATIONS } from "../data/world";
import "./JourneyWelcome.css";

const InteractivePlanet = lazy(() => import("./InteractivePlanet").then((module) => ({ default: module.InteractivePlanet })));

interface Props {
  onStart: () => void;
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
  const selectedDestination = WORLD_DESTINATIONS.find((item) => item.id === selectedDestinationId) ?? DEFAULT_DESTINATION;

  useEffect(() => {
    if (exiting || !zooming) return;
    setFlightImageLoaded(false);
    setFlightStage(0);
    const continentTimer = window.setTimeout(() => { setFlightImageLoaded(false); setFlightStage(1); }, 220);
    const valleyTimer = window.setTimeout(() => { setFlightImageLoaded(false); setFlightStage(2); }, 820);
    const outskirtsTimer = window.setTimeout(() => { setFlightImageLoaded(false); setFlightStage(3); }, 1420);
    const approachTimer = window.setTimeout(() => { setFlightImageLoaded(false); setFlightStage(4); }, 2020);
    const cityTimer = window.setTimeout(() => { setFlightImageLoaded(false); setFlightStage(5); }, 2620);
    const mapTimer = window.setTimeout(() => { setFlightImageLoaded(false); setFlightStage(6); }, 3220);
    const enterMapTimer = window.setTimeout(onStart, 3920);
    return () => { [continentTimer, valleyTimer, outskirtsTimer, approachTimer, cityTimer, mapTimer, enterMapTimer].forEach(window.clearTimeout); };
  }, [zooming, onStart, exiting]);

  const chooseDestination = (id: string, screenX = window.innerWidth / 2, screenY = window.innerHeight * .51) => {
    if (zooming || exiting) return;
    setSelectedDestinationId(id);
    setFlightOrigin([screenX / window.innerWidth * 100, screenY / window.innerHeight * 100]);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { onStart(); return; }
    setZooming(true);
  };

  return (
    <main
      className={`journey-welcome${zooming ? " is-flying" : ""}${flightStage === 1 ? " is-flight-continent" : ""}${flightStage === 2 ? " is-flight-valley" : ""}${flightStage === 3 ? " is-flight-outskirts" : ""}${flightStage === 4 ? " is-flight-approach" : ""}${flightStage === 5 ? " is-flight-city" : ""}${flightStage === 6 ? " is-flight-neighborhood" : ""}${exiting ? " is-exiting" : ""}`}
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
        <p className="journey-welcome-description">اختر نقطة على الكوكب لتطِر إلى خريطتها، ثم اكتشف أحياءها ومحطّاتها.</p>
      </header>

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
        {flightStage > 0 && <img key={flightStage} src={flightStage === 1 ? "/world/flight-continent.png" : flightStage === 2 ? "/world/flight-valley.webp" : flightStage === 3 ? "/world/flight-outskirts.webp" : flightStage === 4 ? "/world/flight-approach.webp" : flightStage === 5 ? "/world/flight-city.png" : "/city/city-map.webp"} alt="" onLoad={() => setFlightImageLoaded(true)} onError={() => setFlightImageLoaded(false)} />}
      </div>

      <div className="planet-zoom-controls" role="group" aria-label="تقريب الكوكب وإبعاده">
        <button type="button" onClick={() => setZoomLevel((level) => Math.min(5, level + 1))} disabled={zoomLevel === 5 || zooming || exiting} aria-label="تقريب الكوكب" title="تقريب">＋</button>
        <output aria-live="polite">{100 + zoomLevel * 20}٪</output>
        <button type="button" onClick={() => setZoomLevel((level) => Math.max(0, level - 1))} disabled={zoomLevel === 0 || zooming || exiting} aria-label="إبعاد الكوكب" title="إبعاد">−</button>
      </div>

      <footer className="journey-world-controls" dir="rtl">
        <div className="journey-world-location">
          <span className="journey-world-location-kicker">وجهتك المحددة</span>
          <strong>{selectedDestination.continent} <i>←</i> {selectedDestination.city} <i>←</i> {selectedDestination.neighborhood}</strong>
        </div>
        <button className="journey-welcome-start" type="button" onClick={() => chooseDestination(selectedDestination.id)} disabled={zooming || exiting}>
          {zooming ? `نقترب من ${selectedDestination.neighborhood}…` : `افتح خريطة ${selectedDestination.neighborhood}`} <span aria-hidden="true">←</span>
        </button>
        <p className="journey-welcome-hint">اسحب لتدوير الكوكب · مرّر للتقريب · اضغط العلامة الذهبية لفتح الخريطة</p>
      </footer>
    </main>
  );
}
