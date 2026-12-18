import { useEffect, useState } from "react";

import "./journey.css";

// One stop per year, merging education, experience and milestones.
const TIMELINE = [
  {
    year: "2023", tag: "LAUNCH", mission: "MISSION START",
    title: "Started B.Tech in Computer Science",
    place: "RCC Institute of Information Technology, Kolkata (Class of 2027)",
    text: "Joined RCC Institute of Information Technology, Kolkata (class of 2027). Began building personal projects and learning web development, UI design and 3D modelling.",
    tags: ["Java", "HTML/CSS", "Figma", "Blender"],
  },
  {
    year: "2024", tag: "ORBITAL CORE", mission: "ORBITAL CORE",
    title: "Computer vision and SIH recognition",
    place: "Attendify · Smart India Hackathon",
    text: "Built Attendify, a real-time face recognition attendance system, and was nominated as an institute candidate for the Smart India Hackathon.",
    tags: ["Python", "OpenCV", "ArcFace", "Firebase"],
  },
  {
    year: "2025", tag: "EXPEDITION", mission: "SYSTEM EXPEDITION",
    title: "Full-stack AI products",
    place: "Hackathons · Applied AI",
    text: "Fine-tuned vision models for pothole and crop disease detection, competed in hackathons, and shipped AI applications with Docker and cloud deployment.",
    tags: ["PyTorch", "YOLOv8", "FastAPI", "React", "Docker"],
  },
  {
    year: "2026", tag: "MISSION CURRENT", mission: "CURRENT DEPLOYMENT",
    title: "Research intern at IIT Patna",
    place: "PLANR Lab, IIT Patna",
    period: "Aug 2025 - Present",
    location: "Patna, Bihar · Remote",
    text: "Researching spatio-temporal graph dynamics at the PLANR Lab, IIT Patna.",
    tags: ["Research", "Spatio-Temporal Graphs", "Deep Learning"],
  },
];

/** Newest first. */
const STOPS = [...TIMELINE].reverse();

type Stop = (typeof STOPS)[number];

/** Seconds each year stays selected before the timeline moves on by itself. */
const AUTO_ADVANCE_MS = 5000;

function Card({ stop }: { stop: Stop }) {
  return (
    <div className="tlv-card">
      <h3 className="tlv-title">{stop.title}</h3>
      <div className="tlv-extra"><div>
      <p className="mt-2 text-sm font-medium text-cyan-300 sm:text-base">{stop.place}</p>
      {(stop.period || stop.location) && (
        <p className="tlv-meta">
          {stop.period && <span>{stop.period}</span>}
          {stop.location && <span className="tlv-loc">{stop.location}</span>}
        </p>
      )}
      <p className="mt-2 text-sm leading-6 text-slate-100 sm:text-base">{stop.text}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {stop.tags.map((tag) => (
          <li key={tag} className="rounded-full border border-violet-300/50 bg-violet-400/15 px-2.5 py-0.5 text-xs text-white">
            {tag}
          </li>
        ))}
      </ul>
      </div></div>
    </div>
  );
}

/**
 * Vertical mission timeline: the animated scale sits in the middle, the year's
 * description slides in on its right. `running` pauses the auto-advance while hidden.
 */
export default function Journey({ running = true }: { running?: boolean }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  // A timeline that slides away under the mouse never gets "pointerleave".
  if (!running && paused) setPaused(false);

  const go = (i: number) => setActive(i);

  useEffect(() => {
    if (!running || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % STOPS.length), AUTO_ADVANCE_MS);
    return () => window.clearTimeout(id);
  }, [active, paused, running]);

  return (
    <div className="tlv" onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div className="tlv-scale" style={{ "--tl-active": active } as React.CSSProperties}>
        <div className="tlv-ticks" />
        <div className="tlv-line" />
        <div className="tlv-stops">
          <div className="tlv-trail" />
          {STOPS.map((s, i) => (
            <button
              key={s.year}
              data-sound="waypoint"
              data-step={i}
              type="button"
              className={`tlv-stop ${i === active ? "is-active" : ""} ${i === 0 ? "is-latest" : ""}`}
              style={{ animationDelay: `${0.3 + i * 0.12}s` }}
              aria-pressed={i === active}
              aria-label={`${s.year}: ${s.title}`}
              onClick={() => go(i)}
              // moving the mouse selects; a year sliding under a resting cursor does not
              onPointerMove={(e) => e.pointerType === "mouse" && go(i)}
              onFocus={() => go(i)}
            >
              <span className="tlv-label">
                <span className="tl-year">{s.year}</span>
                <span className="tl-tag">[ {s.tag} ]</span>
              </span>
              <span className="tl-node-wrap"><span className="tl-node" /></span>
            </button>
          ))}
        </div>
      </div>

      {/* Carousel: the chosen year sits in the middle, its neighbours wait blurred above and below. */}
      <div className="tlv-detail">
        {STOPS.map((stop, i) => (
          <div
            key={stop.year}
            className={`tl-item ${i === active ? "is-current" : ""}`}
            style={{ "--o": i - active } as React.CSSProperties}
            aria-hidden={i !== active}
            onClick={() => go(i)}
          >
            <Card stop={stop} />
          </div>
        ))}
      </div>
    </div>
  );
}
