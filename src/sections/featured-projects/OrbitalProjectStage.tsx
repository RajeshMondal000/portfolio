import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Orbit,
  Radio,
  Sparkles,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

import type { Project } from "../../types";
import spacecraft from "../../assets/images/projects/orbital-projector-ship.webp";

interface OrbitalProjectStageProps {
  projects: Project[];
}

const TAU = Math.PI * 2;

/**
 * The featured-project selector is a small orbital scene rather than a card
 * carousel. Project previews travel around the ship on a vertical ellipse.
 * Selecting a preview moves the ship back and left, draws its projection beam,
 * and materializes the project information panel.
 */
export default function OrbitalProjectStage({ projects }: OrbitalProjectStageProps) {
  const fieldRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const targetAngleRef = useRef(0);
  const selectedSlugRef = useRef<string | null>(null);
  const wheelLockRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [orbitIndex, setOrbitIndex] = useState(0);
  const selectedProject = projects.find((project) => project.slug === selectedSlug) ?? null;

  const rotateOrbit = useCallback((direction: number) => {
    if (selectedSlugRef.current || projects.length < 2) return;
    targetAngleRef.current += direction * (TAU / projects.length);
    setOrbitIndex((current) => (current + direction + projects.length) % projects.length);
  }, [projects.length]);

  const selectProject = useCallback((project: Project) => {
    selectedSlugRef.current = project.slug;
    setSelectedSlug(project.slug);
  }, []);

  const returnToOrbit = useCallback(() => {
    selectedSlugRef.current = null;
    setSelectedSlug(null);
  }, []);

  // Position the project modules around a vertical elliptical orbit. The
  // depth value controls scale, brightness and stacking order so previews
  // pass behind and in front of the spacecraft instead of moving as a flat row.
  useEffect(() => {
    let frame = 0;
    let previousTime = 0;
    let angle = targetAngleRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const animateOrbit = (now: number) => {
      const delta = Math.min(40, previousTime ? now - previousTime : 16);
      previousTime = now;

      if (!selectedSlugRef.current && !reducedMotion) {
        // A slow idle drift keeps the orbital system alive without competing
        // with deliberate wheel/touch rotation.
        targetAngleRef.current += delta * 0.000035;
      }

      const blend = 1 - Math.exp(-delta / 145);
      angle += (targetAngleRef.current - angle) * blend;

      const isProjectSelected = selectedSlugRef.current !== null;
      const isMobile = window.innerWidth <= 767;
      const centerX = isMobile ? 50 : (isProjectSelected ? 31 : 50);
      const centerY = isMobile ? (isProjectSelected ? 25 : 29) : 51;
      const radiusX = isMobile
        ? (isProjectSelected ? 36 : 42)
        : (isProjectSelected ? 22 : 34);
      const radiusY = isMobile
        ? (isProjectSelected ? 17 : 25)
        : (isProjectSelected ? 27 : 35);

      projects.forEach((project, index) => {
        const card = cardRefs.current[index];
        if (!card) return;

        const theta = (index / projects.length) * TAU + angle;
        const sine = Math.sin(theta);
        const cosine = Math.cos(theta);
        const depth = Math.sin(theta + 0.35);
        const x = centerX + sine * radiusX;
        const y = centerY - cosine * radiusY;
        const isSelected = project.slug === selectedSlugRef.current;
        const baseScale = isProjectSelected
          ? 0.62 + ((depth + 1) / 2) * 0.17
          : 0.68 + ((depth + 1) / 2) * 0.24;
        const scale = baseScale + (isSelected ? 0.16 : 0);
        const z = depth * (isProjectSelected ? 115 : 175);
        const tilt = -sine * 17;

        card.style.left = `${x}%`;
        card.style.top = `${y}%`;
        card.style.transform = `translate3d(-50%, -50%, 0) translateZ(${z}px) scale(${scale}) rotateY(${tilt}deg)`;
        card.style.zIndex = String(depth > 0 ? 24 + Math.round(depth * 8) : 4 + Math.round((depth + 1) * 5));
        card.style.opacity = isProjectSelected
          ? (isSelected ? "1" : "0.34")
          : String(0.68 + ((depth + 1) / 2) * 0.32);
        card.style.filter = isProjectSelected && !isSelected
          ? "saturate(.55) brightness(.58)"
          : "none";
      });

      frame = window.requestAnimationFrame(animateOrbit);
    };

    frame = window.requestAnimationFrame(animateOrbit);
    return () => window.cancelAnimationFrame(frame);
  }, [projects]);

  // Wheel and touch gestures over the orbital field rotate the modules instead
  // of triggering the homepage's full-screen scene navigation.
  useEffect(() => {
    const field = fieldRef.current;
    if (!field) return;

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || selectedSlugRef.current) return;
      const raw = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (Math.abs(raw) < 5) return;
      event.preventDefault();
      event.stopPropagation();

      const now = performance.now();
      if (now < wheelLockRef.current) return;
      wheelLockRef.current = now + 330;
      rotateOrbit(raw > 0 ? 1 : -1);
    };

    const onTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1 || selectedSlugRef.current) {
        touchStartRef.current = null;
        return;
      }
      touchStartRef.current = {
        x: event.touches[0].clientX,
        y: event.touches[0].clientY,
      };
    };

    const onTouchEnd = (event: TouchEvent) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      if (!start || selectedSlugRef.current) return;
      const touch = event.changedTouches[0];
      if (!touch) return;

      const dx = start.x - touch.clientX;
      const dy = start.y - touch.clientY;
      const distance = Math.max(Math.abs(dx), Math.abs(dy));
      if (distance < 42) return;

      event.stopPropagation();
      rotateOrbit(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : -1) : (dy > 0 ? 1 : -1));
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (selectedSlugRef.current) return;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        event.stopPropagation();
        rotateOrbit(1);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        event.stopPropagation();
        rotateOrbit(-1);
      }
    };

    field.addEventListener("wheel", onWheel, { passive: false });
    field.addEventListener("touchstart", onTouchStart, { passive: true });
    field.addEventListener("touchend", onTouchEnd, { passive: true });
    field.addEventListener("keydown", onKeyDown);

    return () => {
      field.removeEventListener("wheel", onWheel);
      field.removeEventListener("touchstart", onTouchStart);
      field.removeEventListener("touchend", onTouchEnd);
      field.removeEventListener("keydown", onKeyDown);
    };
  }, [rotateOrbit]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && selectedSlugRef.current) returnToOrbit();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [returnToOrbit]);

  return (
    <div
      className={`orbital-stage ${selectedProject ? "is-project-selected" : ""}`}
      data-selected-project={selectedProject?.slug ?? ""}
    >
      <div className="orbital-stage-glow" aria-hidden="true" />
      <div className="orbital-track orbital-track-outer" aria-hidden="true" />
      <div className="orbital-track orbital-track-inner" aria-hidden="true" />

      <div className="orbital-project-field" ref={fieldRef} tabIndex={0} aria-label="Orbiting featured project previews">
        {projects.map((project, index) => (
          <button
            key={project.slug}
            ref={(node) => { cardRefs.current[index] = node; }}
            type="button"
            className={`orbital-project-module ${selectedProject?.slug === project.slug ? "is-selected" : ""}`}
            aria-label={`Select project: ${project.title}`}
            aria-pressed={selectedProject?.slug === project.slug}
            onClick={() => selectProject(project)}
          >
            <span className="orbital-module-index">MODULE {String(index + 1).padStart(2, "0")}</span>
            <span className="orbital-module-screen">
              <img src={project.image} alt="" loading="lazy" />
              <span className="orbital-module-scan" aria-hidden="true" />
            </span>
            <span className="orbital-module-title">{project.title}</span>
            <span className="orbital-module-status" aria-hidden="true"><span /> READY</span>
          </button>
        ))}
      </div>

      <div className="orbital-spacecraft" aria-hidden="true">
        <span className="orbital-spacecraft-aura" />
        <img src={spacecraft} alt="" />
        <span className="orbital-emitter-core" />
      </div>

      <svg className="orbital-projection-beam" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="orbital-beam-gradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.12" />
            <stop offset="48%" stopColor="#67e8f9" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#d8fbff" stopOpacity="0.9" />
          </linearGradient>
          <filter id="orbital-beam-blur" x="-30%" y="-300%" width="160%" height="700%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>
        <path className="orbital-beam-cone" d="M 620 300 C 645 282 664 284 692 288 L 692 312 C 664 316 645 318 620 300 Z" />
        <path className="orbital-beam-halo" d="M 620 300 C 646 300 662 300 692 300" filter="url(#orbital-beam-blur)" />
        <path className="orbital-beam-line" d="M 620 300 C 646 300 662 300 692 300" pathLength="100" />
        <path className="orbital-beam-core" d="M 620 300 C 646 300 662 300 692 300" pathLength="100" />
        <circle className="orbital-beam-pulse" r="6">
          <animateMotion dur="1.15s" begin="0.9s" repeatCount="indefinite" path="M 620 300 C 646 300 662 300 692 300" />
        </circle>
        <circle className="orbital-beam-target" cx="692" cy="300" r="13" />
      </svg>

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
                {selectedProject.highlights.slice(0, 4).map((highlight) => (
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
              <button type="button" onClick={() => rotateOrbit(-1)} aria-label="Rotate projects counterclockwise"><ChevronLeft size={17} /></button>
              <span>{String(orbitIndex + 1).padStart(2, "0")} <i>/</i> {String(projects.length).padStart(2, "0")}</span>
              <button type="button" onClick={() => rotateOrbit(1)} aria-label="Rotate projects clockwise"><ChevronRight size={17} /></button>
            </div>
            <span className="orbital-instruction">SCROLL / SWIPE TO ROTATE · SELECT A MODULE TO PROJECT</span>
          </>
        )}
        <Link to="/projects" className="orbital-archive-link">MISSION ARCHIVE <ArrowUpRight size={13} /></Link>
      </div>
    </div>
  );
}
