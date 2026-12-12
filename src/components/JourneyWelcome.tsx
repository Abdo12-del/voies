import { lazy, Suspense, useEffect, useState } from "react";
import { DEFAULT_DESTINATION, WORLD_DESTINATIONS } from "../data/world";
import "./JourneyWelcome.css";

const InteractivePlanet = lazy(() => import("./InteractivePlanet").then((module) => ({ default: module.InteractivePlanet })));

interface Props {
  onStart: () => void;
  exiting?: boolean;
}

/** Explore the fictional planet, then fly from its active marker into the illustrated neighborhood map. */
export function JourneyWelcome({ onStart, exiting = false }: Props) {
  const [zooming, setZooming] = useState(false);
  const [selectedDestinationId, setSelectedDestinationId] = useState(DEFAULT_DESTINATION.id);
  const selectedDestination = WORLD_DESTINATIONS.find((item) => item.id === selectedDestinationId) ?? DEFAULT_DESTINATION;

  useEffect(() => {
    if (!zooming) return;
    const timer = window.setTimeout(onStart, 720);
    return () => window.clearTimeout(timer);
  }, [zooming, onStart]);

  const chooseDestination = (id: string) => {
    if (zooming || exiting) return;
    setSelectedDestinationId(id);
    setZooming(true);
  };

  return (
    <main
      className={`journey-welcome${zooming ? " is-zooming" : ""}${exiting ? " is-exiting" : ""}`}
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
            onSelect={(id) => chooseDestination(id)}
          />
        </Suspense>
        <div className="neighborhood-tag" aria-live="polite">
          <span className="neighborhood-tag-pin">⌂</span>
          <span>
            <small>{selectedDestination.continent} · {selectedDestination.city}</small>
            <strong>{selectedDestination.neighborhood}</strong>
          </span>
        </div>
      </div>

      <footer className="journey-world-controls" dir="rtl">
        <div className="journey-world-location">
          <span className="journey-world-location-kicker">وجهتك المحددة</span>
          <strong>{selectedDestination.continent} <i>←</i> {selectedDestination.city} <i>←</i> {selectedDestination.neighborhood}</strong>
        </div>
        <button className="journey-welcome-start" type="button" onClick={() => chooseDestination(selectedDestination.id)} disabled={zooming || exiting}>
          {zooming ? `نقترب من ${selectedDestination.neighborhood}…` : `افتح خريطة ${selectedDestination.neighborhood}`} <span aria-hidden="true">←</span>
        </button>
        <p className="journey-welcome-hint">اسحب لتدوير الكوكب · اضغط العلامة الذهبية للانتقال إلى الخريطة</p>
      </footer>
    </main>
  );
}
