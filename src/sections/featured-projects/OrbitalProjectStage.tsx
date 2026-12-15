import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Orbit, Radio, Sparkles, X } from "lucide-react";
import { Link } from "react-router-dom";

import type { Project } from "../../types";
import spacecraft from "../../assets/images/projects/orbital-projector-ship.webp";


/**
 * Cylinder geometry. Every card is bent around an imaginary drum: it is cut into
 * K horizontal strips and each strip sits on the drum surface at its own angle,
 * so the focused card itself curves at the top and bottom.
 */
const ASPECT = 1.65; // card width / height (landscape, nothing is cropped)
const RADIUS_K = 1.3; // drum radius = card height * RADIUS_K
const STRIPS = 14;
const SPAN = (180 / Math.PI) / RADIUS_K; // angle covered by one card (deg)
const STEP = SPAN + 1.2; // angle between neighbouring cards (deg)

/**
 * Alignment anchors, as fractions of the (trimmed) ship image. The cards are
 * measured from the ship itself every frame, so they stay locked between the
 * two rings at any screen size.
 */
const GAP = { cx: 0.45, cy: 0.48, width: { desktop: 0.38, mobile: 0.5 } }; // card zone between the rings
const TILT = -22; // deg: left end of the cylinder goes back, right end comes toward the viewer (same as the ship)
const LENS_S = 0.3; // card scale while it shrinks into the ship's lens

/**
 * Portrait project cards sit on a vertical cylinder in front of the ship: the
 * focused card faces the screen, the ones above and below curve away
 * (rotateX + depth). Selecting a card turns the ship left/back with its nose
 * toward the viewer, fires a beam from the mouth and shows the project panel.
 * All movement uses transforms.
 */
export default function OrbitalProjectStage({ projects }: { projects: Project[] }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const shipRef = useRef<HTMLDivElement>(null);
  const emitterRef = useRef<HTMLSpanElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const drumRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const posTarget = useRef(0); // cylinder position, in cards
  const selectedRef = useRef<number>(-1);
  const wheelLock = useRef(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [orbitIndex, setOrbitIndex] = useState(0);
  const selectedProject = projects.find((p) => p.slug === selectedSlug) ?? null;
  const count = projects.length;

  const rotateOrbit = useCallback((direction: number) => {
    if (selectedRef.current >= 0 || count < 2) return;
    posTarget.current += direction;
    setOrbitIndex((current) => (current + direction + count) % count);
  }, [count]);

  const selectProject = useCallback((index: number) => {
    // Turn the cylinder (shortest way) so the chosen card faces the screen.
    posTarget.current = index + Math.round((posTarget.current - index) / count) * count;
    selectedRef.current = index;
    setSelectedSlug(projects[index].slug);
  }, [count, projects]);

  const returnToOrbit = useCallback(() => {
    selectedRef.current = -1;
    setSelectedSlug(null);
  }, []);

  // One loop: eases the drum between idle/selected, turns it, and fades cards by
  // their distance from the focus (o = 0 faces the screen, +/-1 = below/above).
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const size = { ch: 0, radius: 0 };
    const measure = () => {
      const ship = shipRef.current;
      if (!ship) return;
      const mobile = window.innerWidth <= 767;
      // card width = the gap between the rings (offsetWidth ignores CSS transforms)
      const cardW = ship.offsetWidth * (mobile ? GAP.width.mobile : GAP.width.desktop);
      size.ch = cardW / ASPECT;
      size.radius = size.ch * RADIUS_K;
      stage.style.setProperty("--cw", `${cardW}px`);
      stage.style.setProperty("--ch", `${size.ch}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);

    let cur: { cx: number; cy: number; s: number; side: number } | null = null;
    let pos = posTarget.current;
    let frame = 0;
    let previous = 0;

    const tick = (now: number) => {
      const dt = Math.min(40, previous ? now - previous : 16);
      previous = now;
      const selected = selectedRef.current;
      const ship = shipRef.current;
      const emitter = emitterRef.current;
      if (!ship || !emitter) { frame = requestAnimationFrame(tick); return; }

      // Where things really are on screen right now (relative to the stage).
      const sr = stage.getBoundingClientRect();
      const rr = ship.getBoundingClientRect();
      const er = emitter.getBoundingClientRect();
      const emitX = er.left + er.width / 2 - sr.left;
      const emitY = er.top + er.height / 2 - sr.top;
      const goal = selected >= 0
        ? { cx: emitX, cy: emitY, s: LENS_S, side: 0 }
        : { cx: rr.left - sr.left + rr.width * GAP.cx, cy: rr.top - sr.top + rr.height * GAP.cy, s: 1, side: 1 };
      if (!cur) cur = { ...goal };
      const ease = 1 - Math.exp(-dt / 200);
      (Object.keys(cur) as Array<keyof typeof cur>).forEach((k) => { cur![k] += (goal[k] - cur![k]) * ease; });
      pos += (posTarget.current - pos) * (1 - Math.exp(-dt / 130));

      // Beam starts at the ship's lens and ends at the project panel.
      if (beamRef.current) {
        beamRef.current.style.left = `${emitX}px`;
        beamRef.current.style.top = `${emitY}px`;
        const panel = stage.querySelector<HTMLElement>(".project-projection-panel");
        const endX = panel ? panel.getBoundingClientRect().left - sr.left : sr.width * 0.705;
        beamRef.current.style.width = `${Math.max(0, endX - emitX)}px`;
      }

      const cx = cur.cx;
      const cy = cur.cy;
      if (cardsRef.current) cardsRef.current.style.perspectiveOrigin = `${cx}px ${cy}px`;
      if (drumRef.current) {
        drumRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) rotateY(${TILT}deg) translateZ(${-size.radius * cur.s}px) scale3d(${cur.s}, ${cur.s}, ${cur.s}) rotateX(${pos * STEP}deg)`;
      }

      for (let i = 0; i < count; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;
        let o = i - pos;
        o -= count * Math.round(o / count); // shortest loop distance
        const a = Math.abs(o);
        let opacity = a <= 1 ? 1 - 0.12 * a : Math.max(0, 0.88 - (a - 1) * 0.75);
        if (selected >= 0 && i !== selected) opacity *= cur!.side;
        card.style.setProperty("--o", String(opacity)); // opacity lives on the strips (keeps 3D intact)
        card.style.pointerEvents = opacity < 0.2 ? "none" : "auto";
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, [count]);

  // Wheel / swipe / arrow keys rotate the ring instead of changing scenes.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || selectedRef.current >= 0) return;
      const raw = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (Math.abs(raw) < 5) return;
      event.preventDefault();
      event.stopPropagation();
      const now = performance.now();
      if (now < wheelLock.current) return;
      wheelLock.current = now + 330;
      rotateOrbit(raw > 0 ? 1 : -1);
    };
    const onTouchStart = (event: TouchEvent) => {
      touchStart.current = event.touches.length === 1 && selectedRef.current < 0
        ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
    };
    const onTouchEnd = (event: TouchEvent) => {
      const start = touchStart.current;
      touchStart.current = null;
      const touch = event.changedTouches[0];
      if (!start || !touch) return;
      const dx = start.x - touch.clientX;
      const dy = start.y - touch.clientY;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 42) return;
      event.stopPropagation();
      rotateOrbit((Math.abs(dx) > Math.abs(dy) ? dx : dy) > 0 ? 1 : -1);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && selectedRef.current >= 0) { returnToOrbit(); return; }
      if (selectedRef.current >= 0) return;
      const dir = ["ArrowRight", "ArrowDown"].includes(event.key) ? 1 : ["ArrowLeft", "ArrowUp"].includes(event.key) ? -1 : 0;
      if (!dir) return;
      event.preventDefault();
      event.stopPropagation();
      rotateOrbit(dir);
    };

    stage.addEventListener("wheel", onWheel, { passive: false });
    stage.addEventListener("touchstart", onTouchStart, { passive: true });
    stage.addEventListener("touchend", onTouchEnd, { passive: true });
    stage.addEventListener("keydown", onKeyDown);
    return () => {
      stage.removeEventListener("wheel", onWheel);
      stage.removeEventListener("touchstart", onTouchStart);
      stage.removeEventListener("touchend", onTouchEnd);
      stage.removeEventListener("keydown", onKeyDown);
    };
  }, [rotateOrbit, returnToOrbit]);

  return (
    <div
      ref={stageRef}
      tabIndex={0}
      aria-label="Orbiting featured project previews"
      className={`orbital-stage ${selectedProject ? "is-project-selected" : ""}`}
    >
      <div className="orbital-stage-glow" aria-hidden="true" />
      <div ref={shipRef} className="orbital-spacecraft" aria-hidden="true">
        <img src={spacecraft} alt="" />
        <span ref={emitterRef} className="orbital-emitter-core" />
      </div>

      <div ref={beamRef} className="orbital-beam" aria-hidden="true">
        <span className="orbital-beam-cone" />
        <span className="orbital-beam-core" />
        <span className="orbital-beam-target" />
      </div>

      <div ref={cardsRef} className="orbital-cards">
        <div ref={drumRef} className="orbital-drum">
          {projects.map((project, index) => (
            <div
              key={project.slug}
              ref={(node) => { cardRefs.current[index] = node; }}
              role="button"
              tabIndex={0}
              className={`orbital-project-module ${selectedProject?.slug === project.slug ? "is-selected" : ""}`}
              aria-label={`Select project: ${project.title}`}
              aria-pressed={selectedProject?.slug === project.slug}
              onClick={() => selectProject(index)}
              onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); selectProject(index); } }}
            >
              {Array.from({ length: STRIPS }, (_, k) => (
                <span
                  key={k}
                  className="orbital-strip"
                  aria-hidden="true"
                  style={{ "--a": `${-index * STEP}deg`, "--psi": `${-((k + 0.5) / STRIPS - 0.5) * SPAN}deg`, "--k": k } as CSSProperties}
                >
                  <span className="orbital-face">
                    <span className="orbital-module-index">MODULE {String(index + 1).padStart(2, "0")}</span>
                    <span className="orbital-module-screen" style={{ backgroundImage: `url(${project.image})` }} />
                    <span className="orbital-module-title">{project.title}</span>
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <article key={selectedProject.slug} className="project-projection-panel" aria-live="polite">
          <div className="projection-panel-header">
            <span className="projection-kicker"><Radio size={13} /> INCOMING PROJECT DATA</span>
            <span className="projection-online"><i /> ONLINE</span>
          </div>

          <div className="projection-panel-body">
            <div className="projection-category"><Sparkles size={13} /> {selectedProject.category.toUpperCase()}</div>
            <h3>{selectedProject.title}</h3>
            <p className="projection-description">{selectedProject.description}</p>

            {selectedProject.highlights.length > 0 && (
              <div className="projection-highlights">
                <span className="projection-section-label">MISSION CAPABILITIES</span>
                {selectedProject.highlights.slice(0, 3).map((highlight) => (
                  <div className="projection-highlight" key={highlight}>
                    <span aria-hidden="true">✦</span>
                    <p>{highlight}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="projection-technologies">
              <span className="projection-section-label">TECHNOLOGY MATRIX</span>
              <div className="projection-tech-list">
                {selectedProject.technologies.slice(0, 7).map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
                {selectedProject.technologies.length > 7 && <span>+{selectedProject.technologies.length - 7} more</span>}
              </div>
            </div>
          </div>

          <div className="projection-actions">
            {selectedProject.demo && (
              <a href={selectedProject.demo} target="_blank" rel="noopener noreferrer" className="projection-live-link">
                <Radio size={14} /> Live Website <ArrowUpRight size={15} />
              </a>
            )}
            <Link to={`/projects/${selectedProject.slug}`} className="projection-details-link">
              View details <ArrowUpRight size={15} />
            </Link>
          </div>

          <button type="button" className="projection-close" onClick={returnToOrbit} aria-label="Return to orbital project selection">
            <X size={15} />
          </button>
          <span className="projection-corner projection-corner-tl" aria-hidden="true" />
          <span className="projection-corner projection-corner-br" aria-hidden="true" />
        </article>
      )}

      <div className="orbital-stage-footer">
        {selectedProject ? (
          <button type="button" className="orbital-return-button" onClick={returnToOrbit}>
            <Orbit size={14} /> RETURN TO ORBIT
          </button>
        ) : (
          <>
            <div className="orbital-rotation-controls">
              <button type="button" onClick={() => rotateOrbit(-1)} aria-label="Previous project"><ChevronLeft size={17} /></button>
              <span>{String(orbitIndex + 1).padStart(2, "0")} <i>/</i> {String(count).padStart(2, "0")}</span>
              <button type="button" onClick={() => rotateOrbit(1)} aria-label="Next project"><ChevronRight size={17} /></button>
            </div>
            <span className="orbital-instruction">SCROLL / SWIPE TO TURN THE CYLINDER · SELECT A MODULE TO PROJECT</span>
          </>
        )}
        <Link to="/projects" className="orbital-archive-link">MISSION ARCHIVE <ArrowUpRight size={13} /></Link>
      </div>
    </div>
  );
}
