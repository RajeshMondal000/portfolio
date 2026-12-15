import { useEffect, useState } from "react";

import HudFrame from "../../components/HudFrame";
import "./journey.css";

// One stop per year, merging education, experience and milestones.
const STOPS = [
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
    text: "Researching spatio-temporal graph dynamics at the PLANR Lab since August: two months on-site in Patna, now remote.",
    tags: ["Research", "Spatio-Temporal Graphs", "Deep Learning"],
  },
];

type Stop = (typeof STOPS)[number];

function Card({ stop }: { stop: Stop }) {
  return (
    <HudFrame tone="violet" className="mx-auto max-w-3xl p-5 sm:p-6">
      <span className="inline-block rounded border border-amber-300/50 bg-amber-300/10 px-2 py-0.5 font-mono text-[11px] text-amber-200">
        [ WAYPOINT {stop.year} // {stop.mission} ]
      </span>
      <h3 className="mt-3 text-2xl font-bold text-white">{stop.title}</h3>
      <p className="mt-1 text-sm font-medium text-amber-200">{stop.place}</p>
      <p className="mt-3 leading-7 text-white">{stop.text}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {stop.tags.map((tag) => (
          <li key={tag} className="rounded-full border border-violet-300/50 bg-violet-400/15 px-3 py-1 text-xs text-white">
            {tag}
          </li>
        ))}
      </ul>
    </HudFrame>
  );
}

/** A straight mission timeline. Each year has its own card that slides in from the left or right. */
export default function Journey() {
  // dir: 1 = moving forward (new card enters from the right), -1 = backward (from the left)
  const [view, setView] = useState<{ active: number; prev: number | null; dir: 1 | -1 }>({ active: 0, prev: null, dir: 1 });
  const [paused, setPaused] = useState(false);
  const { active, prev, dir } = view;
  const at = (i: number) => `${((i + 0.5) / STOPS.length) * 100}%`;

  const go = (i: number, forced?: 1 | -1) =>
    setView((v) => (i === v.active ? v : { active: i, prev: v.active, dir: forced ?? (i > v.active ? 1 : -1) }));

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => go((active + 1) % STOPS.length, 1), 5000);
    return () => window.clearTimeout(id);
  }, [active, paused]);

  // Drop the outgoing card once its slide has finished.
  useEffect(() => {
    if (prev === null) return;
    const id = window.setTimeout(() => setView((v) => ({ ...v, prev: null })), 650);
    return () => window.clearTimeout(id);
  }, [active, prev]);

  return (
    <div onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div className="tl">
        <div className="tl-ticks tl-ticks-up" />
        <div className="tl-line" />
        <div className="tl-ticks tl-ticks-down" />
        <div className="tl-trail" style={{ width: at(active) }} />
        {STOPS.map((s, i) => (
          <button
            key={s.year}
            type="button"
            className={`tl-stop ${i === active ? "is-active" : ""}`}
            style={{ animationDelay: `${0.3 + i * 0.12}s` }}
            aria-pressed={i === active}
            aria-label={`${s.year}: ${s.title}`}
            onClick={() => go(i)}
            onPointerEnter={() => go(i)}
            onFocus={() => go(i)}
          >
            <span className="tl-node-wrap"><span className="tl-node" /></span>
            <span className="tl-year">{s.year}</span>
            <span className="tl-tag">[ {s.tag} ]</span>
          </button>
        ))}
      </div>

      <div className="tl-stage relative mt-6 overflow-hidden px-1 py-3">
        {prev !== null && (
          <div key={`out-${prev}`} className={`tl-slide absolute inset-x-1 top-3 ${dir > 0 ? "out-left" : "out-right"}`}>
            <Card stop={STOPS[prev]} />
          </div>
        )}
        <div key={`in-${active}`} className={`tl-slide ${prev !== null ? (dir > 0 ? "in-right" : "in-left") : ""}`}>
          <Card stop={STOPS[active]} />
        </div>
      </div>
    </div>
  );
}
