"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./project-comparison.module.css";

const rooms = [
  {
    id: "dachzimmer",
    source: "tall",
    title: "Dachzimmer",
    before: "Unter der Dachschräge stehen Schränke, ein Stuhl und abgestellte Gegenstände.",
    after: "Das Dachzimmer ist ausgeräumt. Der graue Teppichboden liegt frei.",
  },
  {
    id: "esszimmer",
    source: "compact",
    title: "Esszimmer",
    before: "Ein Esstisch mit Stühlen steht auf einem Teppich vor der Schrankwand.",
    after: "Das Esszimmer ist leer und das Parkett ist wieder zu sehen.",
  },
  {
    id: "keller",
    source: "compact",
    title: "Keller",
    before: "Schränke und ein Tisch mit Geschirr und Flaschen füllen den Kellerraum.",
    after: "Die Möbel und Gegenstände sind entfernt. Der Betonboden ist frei.",
  },
] as const;

const gardens = [
  {
    id: "strassenhecke",
    source: "separate",
    title: "Hecke am Straßenrand",
    before: "Dichte Zweige wachsen über den grünen Zaun bis auf den Rasen.",
    after: "Die Hecke ist entlang des Zauns zurückgeschnitten. Der Grünstreifen ist frei.",
  },
  {
    id: "heckenschnitt",
    source: "wide",
    title: "Formschnitt der Gartenhecke",
    before: "Eine hohe, unregelmäßig gewachsene Hecke am Rasenrand.",
    after: "Die Hecke hat eine gleichmäßige Höhe und eine gerade Schnittkante.",
  },
  {
    id: "gartenflaeche",
    source: "wide",
    title: "Zugewachsene Gartenfläche",
    before: "Hoher Bewuchs bedeckt den hinteren Garten bis zur Mauer.",
    after: "Die Fläche vor der Gartenmauer ist freigeschnitten.",
  },
  {
    id: "gartenzaun",
    source: "wide",
    title: "Sträucher am Gartenweg",
    before: "Eine Reihe von Sträuchern steht neben dem gepflasterten Weg.",
    after: "Die Sträucher sind entfernt. Neben dem Weg ist ein freier Pflanzstreifen.",
  },
  {
    id: "durchgang",
    source: "wide",
    title: "Durchgang am Zaun",
    before: "Ausladende Äste versperren den Durchgang am grünen Zaun.",
    after: "Zwischen Sträuchern und Zaun ist der Weg wieder zugänglich.",
  },
  {
    id: "weidezaun",
    source: "wide",
    title: "Weg entlang der Weide",
    before: "Dichter Bewuchs ragt über die hölzerne Einzäunung.",
    after: "Der Weg zwischen Bäumen und Weide ist freigeschnitten.",
  },
] as const;

const galleries = {
  alle: { title: "N-Service im Einsatz", projects: [...rooms, ...gardens] },
  entruempelung: { title: "Entrümpelung", projects: rooms },
  gartenpflege: { title: "Gartenpflege im Einsatz", projects: gardens },
};

type Project = (typeof galleries.alle.projects)[number];

const dimensions = {
  tall: { width: 1448, height: 1086 },
  compact: { width: 720, height: 360 },
  wide: { width: 1600, height: 800 },
  separate: { width: 1600, height: 1200 },
};

function Comparison({ project }: { project: Project }) {
  const separate = project.source === "separate";
  const compact = project.source === "compact";
  const [split, setSplit] = useState(50);
  const [manual, setManual] = useState(false);
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = frame.current;
    if (manual || !element) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pending = 0;
    function update() {
      pending = 0;
      if (motion.matches || !element) return;
      const { top, height } = element.getBoundingClientRect();
      const center = (top + height / 2) / window.innerHeight;
      if (center < -0.5 || center > 1.5) return;
      setSplit(Math.round(Math.min(90, Math.max(10, 50 + (center - 0.5) * 112))));
    }
    function schedule() {
      if (!pending) pending = window.requestAnimationFrame(update);
    }
    function motionChanged() {
      if (motion.matches) setSplit(50);
      else schedule();
    }
    // A newly selected pair starts evenly split until the visitor scrolls.
    motion.addEventListener("change", motionChanged);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(pending);
      motion.removeEventListener("change", motionChanged);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [manual]);

  return (
    <div className={styles.frame} ref={frame}>
      {compact && (
        <svg width="0" height="0" aria-hidden="true" focusable="false">
          <defs>
            {/* Sharpen the small originals at display size without replacing photo details. */}
            <filter id="vergleich-schaerfe" colorInterpolationFilters="sRGB">
              <feGaussianBlur in="SourceGraphic" stdDeviation="1.2" result="soft" />
              <feComposite in="SourceGraphic" in2="soft" operator="arithmetic" k2="1.65" k3="-0.65" />
            </filter>
          </defs>
        </svg>
      )}
      {(["nachher", "vorher"] as const).map((side) => {
        const before = side === "vorher";
        const suffix = separate ? `-${side}` : project.source === "wide" ? "-1600" : "";
        return (
          <div
            key={side}
            className={styles.layer}
            style={before ? { clipPath: `inset(0 ${100 - split}% 0 0)` } : undefined}
          >
            <img
              className={separate ? styles.full : before ? styles.left : styles.right}
              data-format={project.source}
              style={compact ? { filter: "url(#vergleich-schaerfe)" } : undefined}
              src={`/einsaetze/${project.id}${suffix}.jpg`}
              alt={before ? "Vorher. " + project.before : "Nachher. " + project.after}
              {...dimensions[project.source]}
              loading="lazy"
              decoding="async"
              draggable="false"
            />
          </div>
        );
      })}
      <span className={styles.before} hidden={split < 28}>Vorher</span>
      <span className={styles.after} hidden={split > 72}>Nachher</span>
      <span className={styles.divider} style={{ left: split + "%" }} aria-hidden="true">
        <span className={styles.grip} />
      </span>
      <input
        className={styles.range}
        type="range"
        min="0"
        max="100"
        value={split}
        aria-label={`Vorher-Nachher-Vergleich für ${project.title}`}
        aria-valuetext={`${split} Prozent vorher, ${100 - split} Prozent nachher`}
        onChange={(event) => {
          setManual(true);
          setSplit(event.currentTarget.valueAsNumber);
        }}
      />
    </div>
  );
}

export default function ProjectComparison({ service = "alle" }: { service?: keyof typeof galleries }) {
  const { title, projects } = galleries[service];
  const [project, setProject] = useState<Project>(projects[0]);
  return (
    <section className={styles.gallery} id="vorher-nachher" aria-labelledby="projektvergleich">
      <div className={styles.intro}>
        <p className="kicker">{title}</p>
        <h2 id="projektvergleich">Vorher <span>&amp;</span> nachher</h2>
        <p><span className={styles.motionHint}>Beim Scrollen verschiebt sich die Trennlinie. </span>Sie können die Linie ziehen oder mit den Pfeiltasten bewegen.</p>
      </div>
      <Comparison key={project.id} project={project} />
      <div className={styles.selection}>
        <h3 aria-live="polite">{project.title}</h3>
        <div className={styles.thumbs} role="group" aria-label="Motiv auswählen">
          {projects.map((item) => (
            <button type="button" key={item.id} aria-pressed={project === item}
              aria-label={item.title} title={item.title} onClick={() => setProject(item)}>
              <img src={`/einsaetze/${item.id}.jpg`} alt="" loading="lazy"
                data-format={item.source}
                {...(item.source === "tall" ? dimensions.tall : dimensions.compact)}
                className={item.source === "tall" || item.source === "compact" ? styles.left : styles.right} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
