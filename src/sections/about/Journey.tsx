import { useEffect, useState } from "react";

import { education } from "../../data/education";
import { experience } from "../../data/experience";
import { journey } from "../../data/journey";
import "./journey.css";

interface Stop {
  when: string;
  kind: "Education" | "Experience" | "Milestone";
  title: string;
  place?: string;
  points: string[];
  tags?: string[];
}

const startYear = (stop: Stop) => Number(stop.when.match(/\d{4}/)?.[0] ?? 0);

const STOPS: Stop[] = [
  ...education.map((e): Stop => ({ when: e.duration, kind: "Education", title: e.degree, place: e.institute, points: e.description })),
  ...journey.map((j): Stop => ({ when: j.year, kind: "Milestone", title: j.title, points: [j.description], tags: j.tags })),
  ...experience.map((x): Stop => ({ when: x.duration, kind: "Experience", title: x.role, place: x.company, points: x.description })),
].sort((a, b) => startYear(a) - startYear(b));

/** A flight path: a comet travels from star to star through each stop. */
export default function Journey() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const stop = STOPS[active];
  const at = (i: number) => `${((i + 0.5) / STOPS.length) * 100}%`;

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setActive((active + 1) % STOPS.length), 4500);
    return () => window.clearTimeout(id);
  }, [active, paused]);

  return (
    <div onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div className="path">
        <div className="path-line" />
        <div className="path-trail" style={{ width: at(active) }} />
        <div className="path-comet" style={{ left: at(active) }} />
        {STOPS.map((s, i) => (
          <button
            key={s.title}
            type="button"
            className={`path-stop ${i === active ? "is-active" : ""}`}
            style={{ animationDelay: `${0.3 + i * 0.12}s` }}
            aria-pressed={i === active}
            aria-label={`${s.when}: ${s.title}`}
            onClick={() => setActive(i)}
            onPointerEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            <span className="path-star" />
            <span className="path-year">{startYear(s)}</span>
          </button>
        ))}
      </div>

      <article key={active} className="path-card">
        <p className="path-meta">{stop.kind}, {stop.when}</p>
        <h3>{stop.title}</h3>
        {stop.place && <p className="path-place">{stop.place}</p>}
        {stop.points.map((point) => <p key={point} className="path-text">{point}</p>)}
        {stop.tags && (
          <ul>{stop.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        )}
      </article>
    </div>
  );
}
