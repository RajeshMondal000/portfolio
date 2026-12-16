import { useEffect, useRef, useState } from "react";

import AboutPreview from "../about-preview/AboutPreview";

const ENVIRONMENT = "discovery";
/** The scene after About. Coming back from it lands on the timeline. */
const NEXT_ENVIRONMENT = "frontier";
/** Desktop: how long each side stays before switching by itself. */
const AUTO_SWITCH_MS = 45_000;
/** The intro screen gives way to the About content by itself after this. */
const INTRO_MS = 30_000;
/** Input is ignored while a switch is animating (keep >= the CSS durations). */
const SWITCH_MS = 1800;
/** A wheel/trackpad gesture is over after this much silence. */
const WHEEL_QUIET_MS = 220;
const WHEEL_THRESHOLD = 46;
const TOUCH_THRESHOLD = 68;

/** step 0 = focus cards, step 1 = timeline. `moved` = switched since arriving. */
type View = { step: 0 | 1; moved: boolean };

/**
 * Desktop: one screen with two steps. Gestures switch the step directly (no
 * scrolling is involved), and only a gesture beyond the last step is passed on
 * to the warp navigator. Below 1024px everything is stacked.
 */
export default function AboutScene() {
  const stageRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<View>({ step: 0, moved: false });
  const [wide, setWide] = useState(() => window.matchMedia("(min-width: 1024px)").matches);
  const [view, setView] = useState<View>({ step: 0, moved: false });
  const [shown, setShown] = useState(false);
  const introRef = useRef(true);
  const [intro, setIntro] = useState(true);
  const [stageHeight, setStageHeight] = useState(0);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = () => setWide(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!wide) return;
    const port = stageRef.current?.closest<HTMLElement>("[data-warp-scene-scrollport]");
    const scene = port?.closest<HTMLElement>(".warp-scene");
    if (!port || !scene) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let busyUntil = 0;
    let lastWheel = 0;
    let swallowing = false;
    let wheelSum = 0;
    let touchY: number | null = null;
    let autoTimer = 0;
    let introTimer = 0;

    const isCurrent = () => scene.getAttribute("aria-hidden") === "false";
    const canStep = (dir: number) =>
      introRef.current ? dir > 0 : dir > 0 ? viewRef.current.step === 0 : viewRef.current.step === 1;
    const showIntro = (value: boolean) => {
      introRef.current = value;
      setIntro(value);
    };

    const apply = (next: View) => {
      viewRef.current = next;
      setView(next);
    };
    const schedule = () => {
      window.clearTimeout(autoTimer);
      if (reduceMotion.matches) return;
      autoTimer = window.setTimeout(() => {
        if (isCurrent() && !document.hidden) go(viewRef.current.step === 0 ? 1 : 0);
        else schedule();
      }, AUTO_SWITCH_MS);
    };
    const go = (step: 0 | 1) => {
      if (viewRef.current.step === step) return;
      busyUntil = performance.now() + (reduceMotion.matches ? 300 : SWITCH_MS);
      apply({ step, moved: true });
      schedule();
    };

    const reveal = () => {
      window.clearTimeout(introTimer);
      busyUntil = performance.now() + (reduceMotion.matches ? 300 : 1400);
      showIntro(false);
      schedule();
    };
    const advance = (dir: number) => (introRef.current ? reveal() : go(dir > 0 ? 1 : 0));

    const consume = (event: Event) => {
      event.preventDefault();
      event.stopPropagation();
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaY) < 0.5 || !isCurrent()) return;
      const now = performance.now();
      const quiet = now - lastWheel > WHEEL_QUIET_MS;
      lastWheel = now;
      // The tail of a gesture that already switched must not switch or warp again.
      if (now < busyUntil || (swallowing && !quiet)) {
        consume(event);
        return;
      }
      swallowing = false;
      if (quiet) wheelSum = 0;

      const dir = event.deltaY > 0 ? 1 : -1;
      if (!canStep(dir)) return; // edge: let the navigator warp to the next scene
      consume(event);
      wheelSum += event.deltaMode === WheelEvent.DOM_DELTA_LINE ? event.deltaY * 16 : event.deltaY;
      if (Math.abs(wheelSum) < WHEEL_THRESHOLD) return;
      wheelSum = 0;
      swallowing = true;
      advance(dir);
    };

    const onTouchStart = (event: TouchEvent) => {
      touchY = event.touches.length === 1 ? event.touches[0].clientY : null;
    };
    const onTouchEnd = (event: TouchEvent) => {
      const start = touchY;
      touchY = null;
      const end = event.changedTouches[0]?.clientY;
      if (start === null || end === undefined || !isCurrent()) return;
      if (Math.abs(start - end) < TOUCH_THRESHOLD) return;
      const dir = start > end ? 1 : -1;
      if (performance.now() < busyUntil) {
        event.stopPropagation();
      } else if (canStep(dir)) {
        event.stopPropagation();
        advance(dir);
      }
    };

    // Captured on window so it runs before the navigator's own key handler.
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      const root = scene.parentElement;
      if (!isCurrent() || !root?.contains(target)) return;
      if (target.isContentEditable || target.closest("input, textarea, select, button, a, [role='button']")) return;
      let dir = 0;
      if (event.key === "ArrowDown" || event.key === "PageDown" || (event.key === " " && !event.shiftKey)) dir = 1;
      if (event.key === "ArrowUp" || event.key === "PageUp" || (event.key === " " && event.shiftKey)) dir = -1;
      if (!dir) return;
      if (performance.now() < busyUntil) {
        consume(event);
      } else if (canStep(dir)) {
        consume(event);
        advance(dir);
      }
    };

    const onWarp = (event: Event) => {
      const { fromId, toId, isTransitioning } = (event as CustomEvent).detail;
      if (isTransitioning) return;
      if (toId !== ENVIRONMENT) {
        window.clearTimeout(autoTimer);
        window.clearTimeout(introTimer);
        showIntro(toId !== NEXT_ENVIRONMENT);
        setShown(false);
        return;
      }
      apply({ step: fromId === NEXT_ENVIRONMENT ? 1 : 0, moved: false });
      setShown(true);
      window.clearTimeout(introTimer);
      showIntro(fromId !== NEXT_ENVIRONMENT);
      if (introRef.current) {
        window.clearTimeout(autoTimer);
        introTimer = window.setTimeout(() => isCurrent() && reveal(), INTRO_MS);
      } else schedule();
    };
    const onShowTimeline = () => {
      if (introRef.current) reveal();
      go(1);
    };

    const measure = () => setStageHeight(port.clientHeight);
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(port);

    port.addEventListener("wheel", onWheel, { passive: false });
    port.addEventListener("touchstart", onTouchStart, { passive: true });
    port.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("cosmic-warp-progress", onWarp);
    window.addEventListener("about-show-timeline", onShowTimeline);
    return () => {
      window.clearTimeout(autoTimer);
      window.clearTimeout(introTimer);
      resizeObserver.disconnect();
      port.removeEventListener("wheel", onWheel);
      port.removeEventListener("touchstart", onTouchStart);
      port.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("cosmic-warp-progress", onWarp);
      window.removeEventListener("about-show-timeline", onShowTimeline);
    };
  }, [wide]);

  if (!wide) return <AboutPreview stacked />;

  return (
    <div
      ref={stageRef}
      className="relative flex flex-col overflow-hidden"
      style={{
        height: stageHeight || undefined,
        // cancel the scene's own vertical padding so the stage fits exactly
        marginBlock: "calc(-1 * clamp(0.75rem, 2vh, 1.5rem))",
      }}
    >
      <AboutPreview step={view.step} moved={view.moved} shown={shown} intro={intro} />
    </div>
  );
}
