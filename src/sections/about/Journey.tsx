import { useEffect, useRef, useState } from "react";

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
const WHEEL_QUIET_MS = 220;
const WHEEL_THRESHOLD = 46;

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
  const rootRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  // Mouse wheel and finger swipes scroll the years while the pointer is over the timeline.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const last = STOPS.length - 1;
    const canMove = (dir: number) => activeRef.current + dir >= 0 && activeRef.current + dir <= last;
    const move = (dir: number) => setActive((a) => Math.max(0, Math.min(last, a + dir)));

    // Keep wheel/trackpad input on the timeline while there are years in that direction.
    // At either end, let it bubble to the scene navigator so the user can continue on.
    let wheelSum = 0;
    let lastWheel = 0;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaY) < 0.5) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      if (!canMove(dir)) return;

      e.preventDefault();
      e.stopPropagation();
      const now = performance.now();
      if (now - lastWheel > WHEEL_QUIET_MS) wheelSum = 0;
      lastWheel = now;
      wheelSum += e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaY;
      if (Math.abs(wheelSum) < WHEEL_THRESHOLD) return;
      const stepDir = Math.sign(wheelSum);
      wheelSum = 0;
      if (canMove(stepDir)) move(stepDir);
    };

    // Touch: a vertical swipe steps through the years while there is a year to go to in that
    // direction. At the first/last year the swipe is left alone, so the page scrolls normally.
    const STEP_PX = 48;
    let startX = 0;
    let startY = 0;
    let lastY = 0;
    let travelled = 0;
    let mode: "undecided" | "timeline" | "page" = "page";
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) {
        mode = "page";
        return;
      }
      startX = e.touches[0].clientX;
      startY = lastY = e.touches[0].clientY;
      travelled = 0;
      mode = "undecided";
    };
    const onTouchMove = (e: TouchEvent) => {
      if (mode === "page") return;
      const t = e.touches[0];
      if (mode === "undecided") {
        const dx = startX - t.clientX;
        const dy = startY - t.clientY;
        if (Math.hypot(dx, dy) < 8) return;
        const dir = dy > 0 ? 1 : -1;
        mode = Math.abs(dy) > Math.abs(dx) && canMove(dir) ? "timeline" : "page";
        if (mode === "page") return;
      }
      if (e.cancelable) e.preventDefault(); // we own this gesture: no page scroll
      travelled += lastY - t.clientY;
      lastY = t.clientY;
      while (Math.abs(travelled) >= STEP_PX) {
        const dir = Math.sign(travelled);
        if (canMove(dir)) move(dir);
        travelled -= dir * STEP_PX;
      }
    };
    // scene swipes (tablets) must not see a gesture that was used for the years
    const onTouchEnd = (e: TouchEvent) => {
      if (mode === "timeline") e.stopPropagation();
      mode = "page";
    };

    root.addEventListener("wheel", onWheel, { passive: false });
    root.addEventListener("touchstart", onTouchStart, { passive: true });
    root.addEventListener("touchmove", onTouchMove, { passive: false });
    root.addEventListener("touchend", onTouchEnd);
    root.addEventListener("touchcancel", onTouchEnd);
    return () => {
      root.removeEventListener("wheel", onWheel);
      root.removeEventListener("touchstart", onTouchStart);
      root.removeEventListener("touchmove", onTouchMove);
      root.removeEventListener("touchend", onTouchEnd);
      root.removeEventListener("touchcancel", onTouchEnd);
    };
  }, []);

  // The About scene turns wheel / keys into year steps and needs to know where the timeline is.
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("about-timeline-state", { detail: { index: active, count: STOPS.length } }));
  }, [active]);
  useEffect(() => {
    const onMove = (e: Event) => {
      const { dir, to } = (e as CustomEvent).detail as { dir?: number; to?: "first" | "last" };
      const last = STOPS.length - 1;
      setActive((a) => (to === "first" ? 0 : to === "last" ? last : Math.max(0, Math.min(last, a + (dir ?? 0)))));
    };
    window.addEventListener("about-timeline-move", onMove);
    return () => window.removeEventListener("about-timeline-move", onMove);
  }, []);

  useEffect(() => {
    if (!running || paused || active >= STOPS.length - 1 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setActive((a) => Math.min(a + 1, STOPS.length - 1)), AUTO_ADVANCE_MS);
    return () => window.clearTimeout(id);
  }, [active, paused, running]);

  return (
    <div ref={rootRef} className="tlv" onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)} onPointerLeave={() => setPaused(false)}>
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
            style={{ "--o": i - active, "--s": Math.sign(i - active) } as React.CSSProperties}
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
