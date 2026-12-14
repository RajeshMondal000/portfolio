import { useEffect, useState } from "react";

import "./journey.css";

// One stop per year, merging education, experience and milestones.
const STOPS = [
  {
    year: "2023",
    title: "Started B.Tech in Computer Science",
    text: "Joined RCC Institute of Information Technology, Kolkata (class of 2027). Began building personal projects and learning web development, UI design and 3D modelling.",
    tags: ["Java", "HTML/CSS", "Figma", "Blender"],
  },
  {
    year: "2024",
    title: "Computer vision and SIH recognition",
    text: "Built Attendify, a real-time face recognition attendance system, and was nominated as an institute candidate for the Smart India Hackathon.",
    tags: ["Python", "OpenCV", "ArcFace", "Firebase"],
  },
  {
    year: "2025",
    title: "Full-stack AI products",
    text: "Fine-tuned vision models for pothole and crop disease detection, competed in hackathons, and shipped AI applications with Docker and cloud deployment.",
    tags: ["PyTorch", "YOLOv8", "FastAPI", "React", "Docker"],
  },
  {
    year: "2026",
    title: "Research intern at IIT Patna",
    text: "Researching spatio-temporal graph dynamics at the PLANR Lab since August: two months on-site in Patna, now remote.",
    tags: ["Research", "Spatio-Temporal Graphs", "Deep Learning"],
  },
];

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
            aria-label={`${s.year}: ${s.title}`}
            onClick={() => setActive(i)}
            onPointerEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            <span className="path-star" />
            <span className="path-year">{s.year}</span>
          </button>
        ))}
      </div>

      <article key={active} className="path-card">
        <h3>{stop.title}</h3>
        <p className="path-text">{stop.text}</p>
        <ul>{stop.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
      </article>
    </div>
  );
}
