import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { Download, Eye } from "lucide-react";
import { SECTION_IDS } from "../../constants/sections";
import { resume } from "../../data/resume";
import art from "../../assets/images/resume/giant.webp";
import artTall from "../../assets/images/resume/giant-portrait.webp";
import page from "../../assets/images/resume/resume-preview.webp";
import { artReveal, createGiant, nebulaScale, TALL, WIDE } from "./giantCanvas";
import SkillRings from "./SkillRings";
import ResumeViewer from "./ResumeViewer";
import { useZoomMotion } from "../../components/common/useZoomMotion";
import "./resume.css";

/** Once the painted giant covers the gas, the nebula only redraws this often (ms). */
const SETTLED_FRAME_MS = 100;

export default function ResumeSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const artRef = useRef<HTMLImageElement>(null);
  const [shown, setShown] = useState(false);
  const [tall, setTall] = useState(false);
  const [reading, setReading] = useState(false);
  // True only while this section is actually animating; the skill rings sleep otherwise.
  const [live, setLive] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    let draw: ReturnType<typeof createGiant> = null;
    let lastReveal = -1;
    let lastDraw = 0;
    let current: typeof WIDE | null = null;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let frame = 0;
    let start = 0;
    let visits = 0;
    let time = reduce ? 9 : 0;
    let isLive = false;
    // Reduced motion has no frame loop; initialize the rings as active so they
    // still answer drags without scheduling a state update from this effect.
    // Desktop replay rules: animate on the first visit, when coming straight from Home,
    // or when the previous animation started at least REPLAY_AFTER_MS ago. Otherwise the
    // finished giant is simply shown.
    const REPLAY_AFTER_MS = 40000;
    const HOME_ENVIRONMENT = "origin";
    let everAnimated = false;
    let lastAnimatedAt = -Infinity;
    let playOnArrival = true;
    let showFinal = false;

    const render = () => {
      draw?.(time);
      if (artRef.current) {
        // The painted giant condenses out of the gas: blurred and glowing at first.
        const v = artReveal(time);
        if (v !== lastReveal) {
          lastReveal = v;
          artRef.current.style.opacity = String(v);
          // The blur is costly on phones, so only the wide view gets it, and only while it fades in.
          artRef.current.style.filter =
            v >= 1 || current === TALL
              ? "none"
              : `blur(${((1 - v) * 10).toFixed(1)}px) brightness(${(1 + (1 - v) * 0.9).toFixed(2)})`;
        }
      }
      setShown(!draw || time > 3.4);
    };
    const tick = (now: number) => {
      if (!isLive) {
        isLive = true;
        setLive(true);
      }
      // Once the painted giant covers the gas, the nebula only needs a slow drift.
      if (time > 5.2 && now - lastDraw < SETTLED_FRAME_MS) {
        frame = requestAnimationFrame(tick);
        return;
      }
      lastDraw = now;
      if (!start) start = now;
      // Full length the first time, quicker on return visits.
      const t = (now - start) / 1000;
      time = showFinal ? 6 + t : visits > 1 ? (t < 2.5 ? t * 1.8 : t + 2) : t;
      render();
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (isLive && !reduce) {
        isLive = false;
        setLive(false);
      }
    };

    const onWarp = (event: Event) => {
      const { fromId, toId, isTransitioning } = (event as CustomEvent).detail;
      if (reduce) return;
      if (isTransitioning) {
        if (toId === "archive" && fromId !== "archive") {
          stop();
          // Start the rings spinning now, during the warp, so they never look frozen on arrival.
          isLive = true;
          setLive(true);
          playOnArrival =
            !everAnimated ||
            fromId === HOME_ENVIRONMENT ||
            performance.now() - lastAnimatedAt >= REPLAY_AFTER_MS;
          showFinal = !playOnArrival;
          time = playOnArrival ? 0 : 6;
          render();
        }
      } else if (toId !== "archive") {
        stop();
      } else if (!frame) {
        if (playOnArrival) {
          visits += 1;
          everAnimated = true;
          lastAnimatedAt = performance.now();
          showFinal = false;
        }
        start = 0;
        frame = requestAnimationFrame(tick);
      }
    };

    // Portrait screens get the tall giant, wide screens the spread-armed one.
    const observer = new ResizeObserver(() => {
      if (!stage.clientWidth || !stage.clientHeight || !boxRef.current) return;
      const variant = stage.clientWidth < stage.clientHeight ? TALL : WIDE;
      if (variant !== current) {
        draw?.dispose();
        current = variant;
        draw = createGiant(canvas, variant);
        setTall(variant === TALL);
      }
      const fit = Math.min(
        stage.clientWidth / variant.W,
        stage.clientHeight / variant.H,
      );
      boxRef.current.style.width = `${variant.W * fit}px`;
      boxRef.current.style.height = `${variant.H * fit}px`;
      // Nebula gas is soft, so a lower resolution looks the same and runs faster.
      const scale = nebulaScale(variant.W * fit, variant.H * fit);
      canvas.width = Math.ceil(variant.W * fit * scale);
      canvas.height = Math.ceil(variant.H * fit * scale);
      render();
    });
    observer.observe(stage);
    window.addEventListener("cosmic-warp-progress", onWarp);

    // Phones have no warp events (all sections are one scroll), so the reveal
    // starts when the section scrolls into view and pauses when it leaves.
    const phone = window.matchMedia("(max-width: 767px)");
    // Cooldown: after leaving, coming back within 10 s does not replay the
    // animation (a finished giant stays as it was; an unfinished one resumes).
    const COOLDOWN_MS = 10000;
    let leftAt = -Infinity;
    let elapsedMs = 0;
    const viewObserver = new IntersectionObserver(
      ([entry]) => {
        if (!phone.matches || reduce) return;
        if (entry.isIntersecting) {
          if (frame) return;
          const cooling = performance.now() - leftAt < COOLDOWN_MS;
          showFinal = false;
          if (cooling && time > 3.4) return;
          if (cooling && elapsedMs > 0) {
            frame = requestAnimationFrame((now) => {
              start = now - elapsedMs;
              tick(now);
            });
          } else {
            visits += 1;
            start = 0;
            elapsedMs = 0;
            frame = requestAnimationFrame(tick);
          }
        } else if (frame) {
          elapsedMs = start ? performance.now() - start : 0;
          leftAt = performance.now();
          stop();
        } else {
          leftAt = performance.now();
        }
      },
      { threshold: 0.15 },
    );
    viewObserver.observe(stage);
    return () => {
      stop();
      viewObserver.disconnect();
      observer.disconnect();
      window.removeEventListener("cosmic-warp-progress", onWarp);
    };
  }, []);

  // Decode the big images ahead of the reveal so it never waits on them.
  useEffect(() => {
    const portrait = window.innerWidth < window.innerHeight;
    for (const src of [page, portrait ? artTall : art]) {
      const img = new Image();
      img.src = src;
      void img.decode?.().catch(() => { });
    }
  }, []);

  return (
    <section
      id={SECTION_IDS.resume}
      aria-label="Resume"
      tabIndex={-1}
      className="outline-none"
    >
      <div ref={stageRef} className="giant-stage">
        <h2 className="giant-heading">Resume</h2>
        <div
          ref={boxRef}
          className="giant-box"
          data-mode={tall ? "tall" : "wide"}
        >
          <SkillRings visible={shown} active={live} />
          <canvas ref={canvasRef} aria-hidden="true" />
          <div className="giant-art">
            <img
              ref={artRef}
              src={tall ? artTall : art}
              alt=""
              aria-hidden="true"
              style={{ opacity: 0 }}
            />
          </div>
          <div className={`giant-card ${shown ? "is-shown" : ""}`}>
            <button
              type="button"
              className="resume-preview-button"
              onClick={() => setReading(true)}
              aria-label="Read the full resume"
            >
              <img src={page} alt="Preview of Rajesh Mondal's resume" />
            </button>
          </div>
          <a
            className={`giant-pill pill-red ${shown ? "is-shown" : ""}`}
            href={resume.pdf}
            download="Rajesh-Mondal-Resume.pdf"
          >
            <Download size="1.1em" aria-hidden="true" /> Download
          </a>
          <button
            type="button"
            className={`giant-pill pill-blue ${shown ? "is-shown" : ""}`}
            onClick={() => setReading(true)}
          >
            <Eye size="1.1em" aria-hidden="true" /> View
          </button>
        </div>
      </div>

      {reading && <ResumeReader onClosed={() => setReading(false)} />}
    </section>
  );
}

/** Full-screen resume: grows out of the preview card, shrinks back into it on close. */
function ResumeReader({ onClosed }: { onClosed: () => void }) {
  const { boxRef, backdropRef, requestClose } = useZoomMotion(
    () => document.querySelector(".resume-preview-button"),
    onClosed,
    { align: "grow" },
  );

  // Start closing: bring the navbar back right away, while the page is still shrinking
  // (the backdrop fade in useZoomMotion runs from the same moment).
  const startClose = useCallback(() => {
    document.body.classList.remove("resume-reading");
    requestClose();
  }, [requestClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && startClose();
    window.addEventListener("keydown", onKey);
    // hides the navbar while the resume is open (see resume.css)
    document.body.classList.add("resume-reading");
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("resume-reading");
    };
  }, [startClose]);

  return createPortal(
    <div
      ref={backdropRef}
      className="resume-reader"
      role="dialog"
      aria-modal="true"
      aria-label="Resume"
      // a click on the empty background closes it; the page, its links and the buttons are left alone
      onClick={(e) => !(e.target as HTMLElement).closest("a, button, img") && startClose()}
    >
      <ResumeViewer pageRef={boxRef} />
    </div>,
    document.body,
  );
}
