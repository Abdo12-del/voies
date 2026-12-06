import { useCallback, useEffect, useRef, useState } from "react";
import {
  CREATORS_CLUB_SESSIONS,
  CREATORS_CLUB_STORY,
  type ClubPerformer,
  type ClubSetting,
  type CreatorsClubScene,
} from "../data/creatorsClubStory";
import { Icon } from "./icons";
import "./LibraryLesson.css";
import "../creators-club-lesson.css";

interface Props {
  id: number;
  mode: "learn" | "review";
  onBack: () => void;
  onPickSpeaker: () => void;
  onComplete: () => void;
}

const PRELOAD_ASSETS = [
  "library-quiet-whisper",
  "library-sami-arrives",
  "club-exterior",
  "club-interior-wide",
  "club-stage-girls-seated",
  "club-seats-listening",
  "club-seats-applause",
];

const BACKGROUND: Record<ClubSetting, string> = {
  "library-whisper": "library-quiet-whisper",
  "library-sami": "library-sami-arrives",
  "club-exterior": "club-exterior",
  "club-interior": "club-interior-wide",
  "sami-stage": "club-stage-girls-seated",
  "maryam-stage": "club-interior-wide",
  "laila-stage": "club-interior-wide",
  "group-stage": "club-interior-wide",
  "club-listening": "club-seats-listening",
  "club-applause": "club-seats-applause",
};

function performerSrc(performer: ClubPerformer) {
  // اللوحات موحّدة المقياس وخط القدم، لكن ارتفاع الجسم مقصود: مريم الأصغر،
  // ثم ليلى (10 سنوات)، ثم سامي الأكبر؛ لا تُسوَّ الأطوال بين الشخصيات.
  if (performer === "sami-monotone") return "/lesson-six/poses/sami-monotone.webp";
  if (performer === "sami-expressive") return "/lesson-five/sami-introducing.webp";
  return `/lesson-six/poses/${performer}.webp`;
}

function ClubGuide({ kind }: { kind: "integration" | "finale-plan" }) {
  const integration = kind === "integration";
  const items = integration
    ? [
        { title: "إلقاءٌ واضح", text: "أقول الكلمات براحة ومن غير صراخ." },
        { title: "تنغيمٌ معبّر", text: "أرفع نغمتي أو أهدّئها بحسب المعنى." },
        { title: "لغة جسد صادقة", text: "أقف براحة، وأنظر بلطف، وأشير بهدوء." },
      ]
    : [
        { title: "البداية", text: "تحيةٌ واضحة وموضوعٌ أعرفه." },
        { title: "الوسط", text: "فكرتان قصيرتان وصوتٌ وحركةٌ متّفقان." },
        { title: "الخاتمة", text: "سؤالٌ للجمهور ثم شكرٌ لطيف." },
      ];
  return (
    <div className="club-guide" aria-hidden="true">
      <div className="club-guide-heading">
        <span>{integration ? "ثلاث مهارات معًا" : "خريطة أدائي الختامي"}</span>
        <strong>{integration ? "كيف يصل كلامي؟" : "من البداية إلى الخاتمة"}</strong>
      </div>
      <div className="club-guide-list">
        {items.map((item, index) => (
          <div className="club-guide-item" key={item.title}>
            <span className="club-guide-number">{index + 1}</span>
            <div>
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SceneVisual({ scene }: { scene: CreatorsClubScene }) {
  const background = BACKGROUND[scene.setting];
  const performers = scene.performers ?? (scene.performer ? [scene.performer] : []);
  return (
    <>
      <div
        className={`club-shot is-${scene.setting}`}
        style={{ backgroundImage: `url(/lesson-six/${background}.webp)` }}
        aria-hidden="true"
      >
        {performers.map((performer) => (
          <img
            key={performer}
            className={`club-performer is-${performer}`}
            src={performerSrc(performer)}
            alt=""
            draggable={false}
          />
        ))}
      </div>
      {scene.guide && <ClubGuide kind={scene.guide} />}
    </>
  );
}

export function CreatorsClubLesson({
  mode,
  onBack,
  onPickSpeaker,
  onComplete,
}: Props) {
  const [index, setIndex] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const card = useRef<HTMLElement>(null);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const scene = CREATORS_CLUB_STORY[index];

  const goTo = useCallback(
    (next: number) => {
      setIndex((current) => {
        const clamped = Math.max(
          0,
          Math.min(CREATORS_CLUB_STORY.length - 1, next),
        );
        return clamped === current ? current : clamped;
      });
    },
    [],
  );

  useEffect(() => {
    if (card.current) card.current.scrollTop = 0;
    heading.current?.focus({ preventScroll: true });
  }, [index]);

  useEffect(() => {
    for (const name of PRELOAD_ASSETS) {
      const image = new Image();
      image.src = `/lesson-six/${name}.webp`;
    }
    for (const path of [
      "/lesson-six/poses/sami-monotone.webp",
      "/lesson-five/sami-introducing.webp",
      "/lesson-six/poses/maryam-greet.webp",
      "/lesson-six/poses/maryam-practice.webp",
      "/lesson-six/poses/maryam-asking.webp",
      "/lesson-six/poses/maryam-confident.webp",
      "/lesson-six/poses/laila-example.webp",
    ]) {
      const image = new Image();
      image.src = path;
    }
  }, []);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (
        document.querySelector("[role=dialog], dialog[open]") ||
        (event.target as HTMLElement | null)?.closest(
          "input, textarea, select [contenteditable], [contenteditable]",
        )
      )
        return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(index + 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(index - 1);
      } else if (event.key === "Home") {
        event.preventDefault();
        goTo(0);
      } else if (event.key === "End") {
        event.preventDefault();
        goTo(CREATORS_CLUB_STORY.length - 1);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [index, goTo]);

  const placeLabel =
    scene.setting === "library-whisper" || scene.setting === "library-sami"
      ? "في المكتبة"
      : scene.setting === "club-exterior"
        ? "على طريق النادي"
        : scene.setting === "club-listening" || scene.setting === "club-applause"
          ? "من مقاعد الجمهور"
          : scene.setting.includes("stage")
            ? "على منصة النادي"
            : "في نادي المبدعين";

  return (
    <main
      className="club-lesson creators-club-lesson"
      dir="rtl"
      aria-label="المحطة السادسة: نادي المبدعين"
      data-lesson="6"
    >
      <div className="library-top">
        <button type="button" onClick={onBack}>
          <Icon name="back" size={18} /> العودة إلى رحلتي
        </button>
        {mode === "review" && <span>وضع المراجعة</span>}
        <button type="button" onClick={onPickSpeaker}>
          <Icon name="wheel" size={18} /> مَن يتحدث؟
        </button>
      </div>

      <section
        className={`club-stage is-${scene.setting}`}
        aria-label={`المشهد ${index + 1} من ${CREATORS_CLUB_STORY.length}: ${scene.title}`}
        onTouchStart={(event) => {
          const point = event.changedTouches[0];
          gesture.current = { x: point.clientX, y: point.clientY };
        }}
        onTouchEnd={(event) => {
          const point = event.changedTouches[0];
          const start = gesture.current;
          gesture.current = null;
          if (
            start &&
            !(event.target as HTMLElement).closest("button") &&
            Math.abs(point.clientX - start.x) >= 48 &&
            Math.abs(point.clientX - start.x) >
              Math.abs(point.clientY - start.y) * 1.2
          ) {
            goTo(index + (point.clientX < start.x ? 1 : -1));
          }
        }}
        onTouchCancel={() => {
          gesture.current = null;
        }}
      >
        <SceneVisual key={scene.id} scene={scene} />

        <article
          ref={card}
          className="club-card"
          tabIndex={0}
          aria-label="نص المشهد وإرشادات المعلم"
        >
          <p className="club-eyebrow">
            ✦ {scene.session
              ? CREATORS_CLUB_SESSIONS[scene.session].label
              : "المحطة السادسة · نادي المبدعين"}
            {` · ${placeLabel}`}
            {scene.phase && ` · ${scene.phase}`}
          </p>
          <h1 ref={heading} tabIndex={-1}>
            {scene.title}
          </h1>
          <span className="club-speaker">{scene.speaker}</span>
          <p className="club-dialogue">{scene.text}</p>
          {scene.example && <p className="club-example">{scene.example}</p>}
          {scene.prompt && <p className="club-prompt">{scene.prompt}</p>}
          {scene.finale &&
            (mode === "review" ? (
              <>
                <p className="club-review">هذه مراجعة ولا تغيّر تقدّم الرحلة.</p>
                <button className="club-finish" type="button" onClick={onBack}>
                  العودة إلى رحلتي
                </button>
              </>
            ) : (
              <button className="club-finish" type="button" onClick={onComplete}>
                إنهاء الحصة ✓
              </button>
            ))}
        </article>
      </section>

      <nav className="club-nav" aria-label="التنقّل بين مشاهد الحصة">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => goTo(index - 1)}
        >
          <Icon name="chevron-right" size={18} /> السابق
        </button>
        <span>
          <bdi>
            المشهد {index + 1} من {CREATORS_CLUB_STORY.length}
          </bdi>
        </span>
        <button
          type="button"
          disabled={index === CREATORS_CLUB_STORY.length - 1}
          onClick={() => goTo(index + 1)}
        >
          التالي <Icon name="chevron-left" size={18} />
        </button>
      </nav>
    </main>
  );
}