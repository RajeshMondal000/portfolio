import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { Download, Eye } from "lucide-react";
import { SECTION_IDS } from "../../constants/sections";
import { resume } from "../../data/resume";
import art from "../../assets/images/resume/giant.webp";
import artTall from "../../assets/images/resume/giant-portrait.webp";
import page from "../../assets/images/resume/resume-preview.webp";
import { artReveal, CARD_TIME, createGiant, ease, nebulaScale, SETTLED_AT, TALL, WIDE } from "./giantCanvas";
import SkillRings from "./SkillRings";
import ResumeViewer from "./ResumeViewer";
import { useZoomMotion } from "../../components/common/useZoomMotion";
import "./resume.css";

/** Once the painted giant covers the gas, the nebula only redraws this often (ms). */
const SETTLED_FRAME_MS = 100;
/**
 * The animation clock never advances by more than this per frame. If a frame is slow (shader
 * compile, the warp finishing, a busy main thread) the animation pauses for that moment instead of
 * skipping ahead, which is what made the start look jerky.
 */
const MAX_FRAME_MS = 40;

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
    let last = 0; // timestamp of the previous frame
    let clock = 0; // seconds of animation played so far, advanced in capped steps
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
          const k = 1 - v;
          // Never exactly 0: a fully transparent image is not drawn at all, so the browser would only
          // upload this big picture at the instant the fade starts, which is a visible hitch.
          artRef.current.style.opacity = String(Math.max(v, 0.005));
          // The blur is costly on phones, so only the wide view gets it. Phones still get the
          // brightening, so the painted giant condenses out of the glow there too.
          artRef.current.style.filter =
            v >= 1
              ? "none"
              : current === TALL
                ? `brightness(${(1 + k * 0.6).toFixed(3)})`
                : `blur(${(k * 10).toFixed(2)}px) brightness(${(1 + k * 0.9).toFixed(3)})`;
        }
      }
      setShown(!draw || time > CARD_TIME);
    };
    const tick = (now: number) => {
      if (!isLive) {
        isLive = true;
        setLive(true);
      }
      // Advance the clock in capped steps (also on frames skipped below, so the drift stays on time).
      clock += last ? Math.min(now - last, MAX_FRAME_MS) / 1000 : 0;
      last = now;
      // Once the painted giant covers the gas, the nebula only needs a slow drift.
      if (time > SETTLED_AT && now - lastDraw < SETTLED_FRAME_MS) {
        frame = requestAnimationFrame(tick);
        return;
      }
      lastDraw = now;
      // Full length the first time, quicker on return visits. The speed-up eases in and out
      // (no sudden change of pace half-way), and ends exactly 2 s ahead of the first-visit timeline.
      time = showFinal ? 6 + clock : visits > 1 ? clock + 2 * ease(clock, 0, 2.5) : clock;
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
        clock = 0;
        last = 0;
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
    const viewObserver = new IntersectionObserver(
      ([entry]) => {
        if (!phone.matches || reduce) return;
        if (entry.isIntersecting) {
          if (frame) return;
          const cooling = performance.now() - leftAt < COOLDOWN_MS;
          showFinal = false;
          if (cooling && time > CARD_TIME) return;
          last = 0; // the first frame back does not count the time spent away
          if (cooling && clock > 0) {
            frame = requestAnimationFrame(tick); // carry on from where it stopped
          } else {
            visits += 1;
            clock = 0;
            frame = requestAnimationFrame(tick);
          }
        } else if (frame) {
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

  // Decode the picture that is actually on screen, so it is ready before the fade starts.
  useEffect(() => {
    void artRef.current?.decode?.().catch(() => {});
  }, [tall]);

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
              style={{ opacity: 0.005 }}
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
    // The Download / Open buttons go at once (see .resume-reader.is-closing in resume.css),
    // they do not wait for the page to shrink back.
    backdropRef.current?.classList.add("is-closing");
    requestClose();
  }, [requestClose, backdropRef]);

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
