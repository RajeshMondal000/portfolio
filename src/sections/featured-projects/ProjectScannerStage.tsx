import { ArrowUpRight, Check, Crosshair, ExternalLink, Radio, Sparkles } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";

import { spaceAudio } from "../../components/audio/spaceAudio";
import shipImage from "../../assets/images/featured/spaceship.webp";
import type { Project } from "../../types";
import { FEATURED_CONFIG } from "./featuredCarousel.config.ts";
import "./featured-carousel.css";
import "./featured-scanner.css";

type ScanPhase = "scanning" | "projecting" | "ready";

const SCAN_DURATION = 1500;
const PROJECTION_REVEAL_DURATION = 800;

function wrapCircularOffset(index: number, scrollPosition: number, total: number): number {
  const raw = (((index - scrollPosition) % total) + total) % total;
  return raw > total / 2 ? raw - total : raw;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Converts a slot offset (0 = front, +-1 = neighbours) into a pose on the ring. */
function cardPose(offset: number) {
  const { ring } = FEATURED_CONFIG;
  const a = Math.min(Math.abs(offset), ring.visibleCutoff);
  const t = Math.min(1, a);
  const fadeSpan = Math.max(0.05, ring.visibleCutoff - 1);
  return {
    angle: offset * ring.stepDeg,
    blur: ring.blur * Math.min(1.6, a),
    brightness: lerp(1, ring.brightness, t),
    opacity: a <= 1 ? lerp(1, ring.opacity, t) : lerp(ring.opacity, 0, (a - 1) / fadeSpan),
  };
}

/** Enlarged screenshot. Click the image (or backdrop, or Esc) to shrink it. */
function Lightbox({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={project.title} onClick={onClose}>
      <button type="button" className="lightbox-image" aria-label="Close enlarged image" autoFocus>
        <img src={project.image} alt={project.title} />
      </button>
      <div className="lightbox-actions" onClick={(e) => e.stopPropagation()}>
        {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
        <Link to={`/projects/${project.slug}`}>More details</Link>
        {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer">Live Website</a>}
      </div>
    </div>,
    document.body,
  );
}

/** The text of one project (topline + body + buttons). Rendered once normally, twice during a scan. */
const MOBILE_MAX = 900;

/** Scales the 3D carousel down on narrow screens (1 = desktop size). */
function getCarouselScale() {
  if (typeof window === "undefined" || window.innerWidth > MOBILE_MAX) return 1;
  const { cardWidth } = FEATURED_CONFIG.carousel;
  return Math.max(0.42, Math.min(0.9, (window.innerWidth * 0.68) / cardWidth));
}

function poseStyle(offset: number, scale = 1) {
  const { ring } = FEATURED_CONFIG;
  const radius = ring.radius * scale;
  const pose = cardPose(offset);
  const visible = Math.abs(offset) <= ring.visibleCutoff && pose.opacity > 0.01;
  return {
    visibility: visible ? "visible" : "hidden",
    opacity: String(pose.opacity),
    zIndex: String(Math.round(100 - Math.abs(offset) * 30)),
    pointerEvents: visible ? "auto" : "none",
    filter: `blur(${pose.blur.toFixed(2)}px) brightness(${pose.brightness.toFixed(3)})`,
    transform: `translate(-50%, -50%) translateZ(${-radius}px) rotateY(${pose.angle.toFixed(2)}deg) translateZ(${radius}px)`,
  };
}

function PanelContent({ project }: { project: Project }) {
  const highlights = project.highlights?.slice(0, 4) ?? [];
  const technologies = project.technologies?.slice(0, 5) ?? [];
  const remainingTechnologyCount = Math.max(0, project.technologies.length - technologies.length);

  return (
    <>
      <div className="project-panel-topline">
        <span className="project-panel-kicker">
          <Sparkles size={12} /> MISSION // PROJECT PROFILE
        </span>
        <Link className="project-panel-details" to="/projects">
          All projects <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="project-panel-body">
        <div className="project-panel-title-row">
          <div>
            <p className="project-panel-category">{project.category}</p>
            <h3>{project.title}</h3>
          </div>
          <span className={`project-panel-status project-panel-status--${project.status === "Completed" ? "completed" : "active"}`}>
            <i /> {project.status.toUpperCase()}
          </span>
        </div>

        <p className="project-panel-description">{project.description}</p>

        {highlights.length > 0 && (
          <div className="project-panel-capabilities">
            <div className="project-panel-section-label">
              <Crosshair size={13} /> KEY CAPABILITIES
            </div>
            <ul>
              {highlights.map((highlight) => (
                <li key={highlight}>
                  <Check size={13} /> <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="project-panel-tech">
          <div className="project-panel-section-label">
            <Radio size={13} /> TECH STACK
          </div>
          <div className="project-tech-list">
            {technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
            {remainingTechnologyCount > 0 && <span className="project-tech-more">+{remainingTechnologyCount} more</span>}
          </div>
        </div>
      </div>

      <div className="project-panel-actions">
        <Link className="project-panel-details" to={`/projects/${project.slug}`}>
          View details <ArrowUpRight size={16} />
        </Link>
        {project.demo && (
          <a className="project-panel-live" href={project.demo} target="_blank" rel="noopener noreferrer">
            Live Website <ExternalLink size={14} />
          </a>
        )}
        {project.github && (
          <a className="project-panel-github" href={project.github} target="_blank" rel="noopener noreferrer">
            GitHub <ExternalLink size={14} />
          </a>
        )}
      </div>
    </>
  );
}

/**
 * Description panel. When the project changes, a blue beam sweeps top to bottom:
 * the new text is revealed above the beam while the old text is wiped away below it.
 */
function ProjectProjection({ project, index }: { project: Project; index: number }) {
  const [shown, setShown] = useState({ project, index });
  const [prev, setPrev] = useState<{ project: Project; index: number } | null>(null);
  const [scanKey, setScanKey] = useState(0);

  useEffect(() => {
    if (project.slug === shown.project.slug) return;
    // Defer the transition update so the effect does not synchronously trigger
    // a second render. The timeout also gives the outgoing panel a stable frame.
    const updateTimer = window.setTimeout(() => {
      setPrev(shown);
      setShown({ project, index });
      setScanKey((k) => k + 1);
    }, 0);
    const timer = window.setTimeout(() => setPrev(null), FEATURED_CONFIG.scan.durationMs + 60);
    return () => {
      window.clearTimeout(updateTimer);
      window.clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project, index]);

  return (
    <div className="project-projection-zone">
      <article className="project-projection-panel is-materializing is-stable" aria-live="polite">
        <div className="scan-stack">
          {prev && (
            <div key={`old-${scanKey}`} className="scan-layer scan-layer--old" aria-hidden="true">
              <PanelContent project={prev.project} />
            </div>
          )}
          <div key={`new-${scanKey}`} className={`scan-layer ${prev ? "scan-layer--new" : ""}`}>
            <PanelContent project={shown.project} />
          </div>
          {prev && <span key={`beam-${scanKey}`} className="scan-beam" aria-hidden="true" />}
        </div>

        <span className="project-panel-corner project-panel-corner--tl" />
        <span className="project-panel-corner project-panel-corner--tr" />
        <span className="project-panel-corner project-panel-corner--bl" />
        <span className="project-panel-corner project-panel-corner--br" />
      </article>
    </div>
  );
}

function ProjectScreen({
  project,
  realIndex,
  offset,
  isSelected,
  isScanning,
  onSelect,
  scale,
}: {
  project: Project;
  realIndex: number;
  offset: number;
  isSelected: boolean;
  isScanning: boolean;
  onSelect: (offset: number) => void;
  scale: number;
}) {
  const { carousel } = FEATURED_CONFIG;

  return (
    <button
      type="button"
      className={`fc-card ${Math.abs(offset) < 0.35 ? "is-center-focus" : ""} ${isScanning ? "is-scanning" : ""}`}
      style={{
        width: carousel.cardWidth * scale,
        height: carousel.cardHeight * scale,
        ...(poseStyle(offset, scale) as CSSProperties),
      }}
      onClick={() => onSelect(offset)}
      aria-pressed={isSelected}
      aria-label={`${project.title} (${project.category})`}
    >
      <span className="fc-card-module">MODULE {String(realIndex + 1).padStart(2, "0")}</span>
      <div className="fc-card-frame" style={{ borderRadius: carousel.borderRadius }}>
        <img src={project.image} alt="" loading="lazy" draggable={false} />
        <span className="fc-card-title">{project.title}</span>
      </div>
    </button>
  );
}

export default function ProjectScannerStage({ projects }: { projects: Project[] }) {
  const { layout, ship, beam, carousel, panel, heading, physics } = FEATURED_CONFIG;

  const drumItems = useMemo(() => {
    if (projects.length === 0) return [];
    if (projects.length >= 3) {
      return projects.map((project, realIndex) => ({ project, realIndex, slotKey: `${project.slug}-${realIndex}` }));
    }
    const repeated: { project: Project; realIndex: number; slotKey: string }[] = [];
    while (repeated.length < 3) {
      for (let i = 0; i < projects.length; i += 1) {
        repeated.push({ project: projects[i], realIndex: i, slotKey: `${projects[i].slug}-${repeated.length}` });
      }
    }
    return repeated;
  }, [projects]);

  const slotCount = drumItems.length;
  const realCount = projects.length;
  const initialIndex = Math.min(physics.initialIndex, Math.max(0, realCount - 1));

  const viewportRef = useRef<HTMLDivElement>(null);
  const scrollPosRef = useRef<number>(initialIndex);
  const targetPosRef = useRef<number>(initialIndex);
  const velocityRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);
  const dragLastXRef = useRef<number>(0);
  const dragMovedRef = useRef<boolean>(false);
  const selectedRealIndexRef = useRef<number>(initialIndex);

  const [isPhone, setIsPhone] = useState(() => typeof window !== "undefined" && window.innerWidth <= MOBILE_MAX);
  const trackRef = useRef<HTMLDivElement>(null);
  const loopCount = projects.length > 1 ? 3 : 1;
  // Infinite circular swipe on phones: three copies of the list; whenever the
  // scroll goes idle it is silently moved back to the middle copy.
  useEffect(() => {
    const track = trackRef.current;
    const n = projects.length;
    if (!isPhone || !track || loopCount === 1) return;

    const geometry = () => {
      const first = track.children[0] as HTMLElement | undefined;
      const middle = track.children[n] as HTMLElement | undefined;
      if (!first || !middle) return null;
      const set = middle.offsetLeft - first.offsetLeft;
      return { set, pitch: set / n };
    };
    const recenter = () => {
      const g = geometry();
      if (!g || g.set <= 0) return;
      const index = Math.round(track.scrollLeft / g.pitch);
      if (index < n) track.scrollLeft += g.set;
      else if (index >= 2 * n) track.scrollLeft -= g.set;
    };

    recenter();
    const start = geometry();
    if (start) track.scrollLeft = start.set; // begin on project 1 of the middle copy

    let timer = 0;
    let lastIndex = -1;
    const onScroll = () => {
      const g = geometry();
      if (g && g.pitch > 0) {
        const index = Math.round(track.scrollLeft / g.pitch) % n;
        if (lastIndex >= 0 && index !== lastIndex) spaceAudio.swipe();
        lastIndex = index;
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(recenter, 140);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("scrollend", recenter);
    window.addEventListener("resize", recenter);
    return () => {
      window.clearTimeout(timer);
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("scrollend", recenter);
      window.removeEventListener("resize", recenter);
    };
  }, [isPhone, loopCount, projects.length]);

  const [scale, setScale] = useState(getCarouselScale);
  const scaleRef = useRef(scale);
  useEffect(() => {
    scaleRef.current = scale;
  }, [scale]);
  useEffect(() => {
    const onResize = () => {
      const next = getCarouselScale();
      setIsPhone(window.innerWidth <= MOBILE_MAX);
      setScale((prev) => (Math.abs(prev - next) > 0.02 ? next : prev));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  const kickRef = useRef<() => void>(() => {});
  // Card poses are written straight to the DOM while spinning; React only
  // re-renders when the selection or phase changes.
  const [scrollPos, setScrollPos] = useState<number>(initialIndex);
  const [selectedIndex, setSelectedIndex] = useState<number>(initialIndex);
  const [phase, setPhase] = useState<ScanPhase>("scanning");
  const [scanRun, setScanRun] = useState<number>(1);

  const [zoomed, setZoomed] = useState<Project | null>(null);
  const closeZoom = useCallback(() => setZoomed(null), []);
  const lightbox = zoomed && <Lightbox project={zoomed} onClose={closeZoom} />;

  const startScan = useCallback(
    (realIndex: number) => {
      if (realCount === 0) return;
      const safeIndex = ((realIndex % realCount) + realCount) % realCount;
      selectedRealIndexRef.current = safeIndex;
      spaceAudio.swipe();
      setSelectedIndex(safeIndex);
      setPhase("scanning");
      setScanRun((run) => run + 1);
    },
    [realCount],
  );

  // scanning (stars form box) -> projecting (box morphs into text) -> ready
  useEffect(() => {
    if (scanRun === 0) return;
    let revealTimer = 0;
    const scanTimer = window.setTimeout(() => {
      setPhase("projecting");
      revealTimer = window.setTimeout(() => setPhase("ready"), PROJECTION_REVEAL_DURATION);
    }, SCAN_DURATION);
    return () => {
      window.clearTimeout(scanTimer);
      window.clearTimeout(revealTimer);
    };
  }, [scanRun]);

  // Momentum + snap animation loop
  useEffect(() => {
    if (slotCount === 0) return;
    let rafId = 0;
    let lastTime = 0;
    let running = false;
    let visible = true;

    const applyPoses = (pos: number) => {
      const cards = viewportRef.current?.querySelectorAll<HTMLButtonElement>(".fc-card");
      if (!cards) return;
      for (let i = 0; i < slotCount; i++) {
        const el = cards[i];
        if (!el) continue;
        const offset = wrapCircularOffset(i, pos, slotCount);
        Object.assign(el.style, poseStyle(offset, scaleRef.current));
        el.classList.toggle("is-center-focus", Math.abs(offset) < 0.35);
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!isDraggingRef.current) {
        if (Math.abs(velocityRef.current) > 0.002) {
          targetPosRef.current += velocityRef.current * dt;
          velocityRef.current *= Math.pow(physics.damping, dt);
        } else {
          velocityRef.current = 0;
          const nearest = Math.round(targetPosRef.current);
          targetPosRef.current += (nearest - targetPosRef.current) * Math.min(1, dt * physics.snapSpeed);
        }
      }

      const diff = targetPosRef.current - scrollPosRef.current;
      if (Math.abs(diff) > 0.0004 || Math.abs(velocityRef.current) > 0.002) {
        scrollPosRef.current += diff * Math.min(1, dt * physics.followSpeed);
        applyPoses(scrollPosRef.current);

        const activeSlot = ((Math.round(scrollPosRef.current) % slotCount) + slotCount) % slotCount;
        const activeReal = drumItems[activeSlot]?.realIndex ?? 0;
        if (activeReal !== selectedRealIndexRef.current) startScan(activeReal);
      }
      const settled = !isDraggingRef.current
        && velocityRef.current === 0
        && Math.abs(targetPosRef.current - scrollPosRef.current) <= 0.0004
        && Math.abs(Math.round(targetPosRef.current) - targetPosRef.current) <= 0.0004;
      if (visible && !settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        running = false;
        if (settled) setScrollPos(scrollPosRef.current);
      }
    };

    const kick = () => {
      if (running || !visible) return;
      running = true;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };
    kickRef.current = kick;

    // Sleep while the scene is hidden (display: none) or scrolled away.
    const viewport = viewportRef.current;
    const observer = viewport && typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          if (visible) kick();
        })
      : null;
    if (viewport) observer?.observe(viewport);

    kick();
    return () => {
      observer?.disconnect();
      kickRef.current = () => {};
      running = false;
      window.cancelAnimationFrame(rafId);
    };
  }, [drumItems, physics.damping, physics.followSpeed, physics.snapSpeed, slotCount, startScan]);

  // Mouse wheel / trackpad: ONE notch = ONE project (clock-like ticks, no gliding)
  const lastStepTimeRef = useRef<number>(0);
  const wheelAccumRef = useRef<number>(0);
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || slotCount === 0) return;
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      // Only react when the pointer is directly over a project screen; elsewhere the page scrolls normally
      if (!(event.target as Element | null)?.closest?.(".fc-card")) return;
      event.preventDefault();
      event.stopPropagation();
      const now = performance.now();
      // Ignore the tail of a trackpad swipe / rapid notches while a step is still "ticking"
      if (now - lastStepTimeRef.current < physics.stepCooldownMs) {
        wheelAccumRef.current = 0;
        return;
      }
      const raw = Math.abs(event.deltaX) >= Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      wheelAccumRef.current += raw;
      if (Math.abs(wheelAccumRef.current) < physics.wheelStepThreshold) return;
      const dir = wheelAccumRef.current > 0 ? 1 : -1;
      wheelAccumRef.current = 0;
      lastStepTimeRef.current = now;
      velocityRef.current = 0;
      targetPosRef.current = Math.round(targetPosRef.current) + dir;
      kickRef.current();
    };
    viewport.addEventListener("wheel", onWheel, { passive: false });
    return () => viewport.removeEventListener("wheel", onWheel);
  }, [physics.stepCooldownMs, physics.wheelStepThreshold, slotCount]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!(event.target as Element | null)?.closest?.(".fc-card")) return;
    isDraggingRef.current = true;
    dragLastXRef.current = event.clientX;
    dragMovedRef.current = false;
    velocityRef.current = 0;
    kickRef.current();
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = event.clientX - dragLastXRef.current;
    if (Math.abs(dx) > 4) dragMovedRef.current = true;
    dragLastXRef.current = event.clientX;
    const deltaSlots = -dx / physics.dragPixelsPerSlot;
    targetPosRef.current += deltaSlots;
    velocityRef.current = deltaSlots * 14;
    kickRef.current();
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
    kickRef.current();
  };

  const rotateByOffset = (offset: number) => {
    if (dragMovedRef.current) {
      dragMovedRef.current = false;
      return;
    }
    velocityRef.current = 0;
    const front = Math.abs(wrapCircularOffset(selectedIndex, scrollPosRef.current, slotCount)) < 0.35;
    if (Math.abs(offset) < 0.35 && front) {
      setZoomed(projects[selectedIndex]);
      return;
    }
    targetPosRef.current = Math.round(scrollPosRef.current + offset);
    kickRef.current();
  };

  const selectedProject = projects[selectedIndex];
  if (!selectedProject) return null;

  // Config -> CSS variables (used by featured-carousel.css)
  const stageVars = {
    "--fp-left-width": `${layout.leftWidthPercent}%`,
    "--fp-ship-width": `${ship.widthPercent}%`,
    "--fp-ship-bottom": `${ship.bottomPercent}%`,
    "--fp-ship-x": `${ship.offsetXPx}px`,
    "--fp-ship-float": `${ship.floatPx}px`,
    "--fp-ship-float-time": `${ship.floatSeconds}s`,
    "--fp-ship-glow": ship.glow,
    "--fp-beam-apex": `${beam.apexFromShipTopPercent}%`,
    "--fp-beam-length": `${beam.length * scale}px`,
    "--fp-beam-bottom-w": `${beam.bottomWidth * scale}px`,
    "--fp-beam-top-w": `${beam.topWidth * scale}px`,
    "--fp-mobile-left-h": `${Math.round(carousel.cardHeight * scale + 175)}px`,
    "--fp-beam-opacity": beam.opacity,
    "--fp-card-y": scale < 1 ? "32%" : `${carousel.centerYPercent}%`,
    "--fp-card-h": `${carousel.cardHeight * scale}px`,
    "--fp-heading-size": heading.fontSize,
    "--fp-heading-top": `${heading.topPx}px`,
    "--fp-heading-left": `${heading.leftPx}px`,
    "--fp-panel-w": `${panel.widthPercent}%`,
    "--fp-panel-top": `${panel.topPx}px`,
    "--fp-panel-bottom": `${panel.bottomClearancePx}px`,
    "--fp-scan-time": `${FEATURED_CONFIG.scan.durationMs}ms`,
    "--fp-scan-color": FEATURED_CONFIG.scan.color,
    "--fp-scan-thick": `${FEATURED_CONFIG.scan.thickness}px`,
    "--fp-scan-trail": `${FEATURED_CONFIG.scan.trailPx}px`,
    "--fp-panel-border": panel.borderOpacity,
    "--fp-panel-bg": panel.backgroundOpacity,
    "--fp-panel-blur": `${panel.backdropBlur}px`,
  } as CSSProperties;

  // Phones: each project is ONE card (image on top, description attached below),
  // and the cards form a normal, fast, native horizontal swipe above the spaceship.
  if (isPhone) {
    return (
      <div className="project-scanner-stage project-scanner-stage--mobile" style={stageVars}>
        <header className="featured-mission-heading fc-heading">
          <div className="featured-mission-title-frame">
            <span className="featured-mission-corner featured-mission-corner--tl" />
            <span className="featured-mission-corner featured-mission-corner--tr" />
            <span className="featured-mission-corner featured-mission-corner--bl" />
            <span className="featured-mission-corner featured-mission-corner--br" />
            <h2>Featured Projects</h2>
          </div>
        </header>

        <div className="fcm-wrap">
          <div ref={trackRef} className="fcm-track" role="region" aria-label="Featured projects, swipe sideways" tabIndex={0}>
            {Array.from({ length: loopCount }, (_, copy) => projects.map((project, index) => (
              <article
                className="fcm-card"
                key={`${copy}-${project.slug}`}
                inert={loopCount > 1 && copy !== 1}
                aria-hidden={loopCount > 1 && copy !== 1 ? true : undefined}
              >
                <div className="fcm-image" onClick={() => setZoomed(project)}>
                  <span className="fc-card-module">MODULE {String(index + 1).padStart(2, "0")}</span>
                  <img src={project.image} alt="" loading={copy === 1 && index === 0 ? "eager" : "lazy"} decoding="async" draggable={false} />
                </div>
                <div className="fcm-body">
                  <PanelContent project={project} />
                </div>
              </article>
            ))).flat()}
          </div>

          <div className="fc-ship fcm-ship" aria-hidden="true">
            <span className="fc-beam" />
            <img className="fc-ship-img" src={shipImage} alt="" draggable={false} />
          </div>
        </div>
        {lightbox}
      </div>
    );
  }

  return (
    <div
      className={`project-scanner-stage project-scanner-stage--${phase}`}
      data-phase={phase}
      style={stageVars}
    >
      <div className="project-scanner-grid">
        <header className="featured-mission-heading fc-heading">
          <div className="featured-mission-title-frame">
            <span className="featured-mission-corner featured-mission-corner--tl" />
            <span className="featured-mission-corner featured-mission-corner--tr" />
            <span className="featured-mission-corner featured-mission-corner--bl" />
            <span className="featured-mission-corner featured-mission-corner--br" />
            <h2>Featured Projects</h2>
          </div>
        </header>
        {/* LEFT (60%): spaceship + light cone + scrollable screens */}
        <aside className="fc-left" aria-label="Project screens">
          <div className="fc-ship" aria-hidden="true">
            <span className="fc-beam" />
            <img className="fc-ship-img" src={shipImage} alt="" draggable={false} />
          </div>

          <div
            ref={viewportRef}
            className="fc-viewport"
            style={{ perspective: `${carousel.perspective * scale}px`, perspectiveOrigin: `50% ${scale < 1 ? 32 : carousel.centerYPercent}%` }}
            tabIndex={0}
            role="region"
            aria-label="Horizontally scrollable project screens"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                event.preventDefault();
                rotateByOffset(1);
              } else if (event.key === "ArrowLeft") {
                event.preventDefault();
                rotateByOffset(-1);
              }
            }}
          >
            {drumItems.map((item, slotIndex) => {
              const offset = wrapCircularOffset(slotIndex, scrollPos, slotCount);
              const isSelected = selectedIndex === item.realIndex && Math.abs(offset) < 0.5;
              return (
                <ProjectScreen
                  key={item.slotKey}
                  project={item.project}
                  realIndex={item.realIndex}
                  offset={offset}
                  isSelected={isSelected}
                  isScanning={isSelected && phase === "scanning"}
                  onSelect={rotateByOffset}
                  scale={scale}
                />
              );
            })}
          </div>
        </aside>

        {/* RIGHT (40%): description only */}
        <section className="project-right-workspace" aria-label="Selected project details">
          <div className="project-projection-column">
            <ProjectProjection project={selectedProject} index={selectedIndex} />
          </div>
        </section>
      </div>
      {lightbox}
    </div>
  );
}
