import { useEffect, useRef, useState } from "react";

import AboutPreview from "../about-preview/AboutPreview";

/** Share of the screen height used as scroll distance between "cards" and "timeline". */
const SCROLL_EXTRA = 0.5;
const ENVIRONMENT = "discovery";

/**
 * One About scene with two steps on the right-hand side:
 *   step 0: the three focus cards,  step 1: the timeline.
 * The left copy never changes. Scrolling down switches 0 -> 1, scrolling up goes
 * back; once the timeline is showing, the next scroll warps to the next scene.
 * Tablets/phones skip the stage and show everything stacked in one scroll.
 */
export default function AboutScene() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(() => window.matchMedia("(min-width: 1024px)").matches);
  const [step, setStep] = useState<0 | 1>(0);
  const [stageHeight, setStageHeight] = useState(0);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = () => setWide(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!wide) return;
    const port = wrapRef.current?.closest<HTMLElement>("[data-warp-scene-scrollport]");
    if (!port) return;

    let current: 0 | 1 = 0;
    let lockUntil = 0;
    const maxScroll = () => Math.max(0, port.scrollHeight - port.clientHeight);
    const measure = () => setStageHeight(port.clientHeight);
    measure();
    const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    resizeObserver?.observe(port);

    const go = (next: 0 | 1) => {
      if (current === next) return;
      current = next;
      setStep(next);
      lockUntil = performance.now() + 600; // swallow the rest of this wheel gesture
      port.scrollTo({ top: next ? maxScroll() : 0, behavior: "smooth" });
    };
    const onScroll = () => {
      const max = maxScroll();
      if (max <= 0) return;
      if (current === 0 && port.scrollTop > max * 0.2) go(1);
      else if (current === 1 && port.scrollTop < max * 0.8) go(0);
    };
    // Keeps one flick from both switching the step and warping away.
    const onWheel = (event: WheelEvent) => {
      if (performance.now() < lockUntil) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    const onWarp = (event: Event) => {
      const { toId, isTransitioning } = (event as CustomEvent).detail;
      if (isTransitioning || toId !== ENVIRONMENT) return;
      current = maxScroll() > 0 && port.scrollTop > maxScroll() / 2 ? 1 : 0;
      setStep(current);
    };
    const onShowTimeline = () => go(1);

    port.addEventListener("scroll", onScroll, { passive: true });
    port.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("cosmic-warp-progress", onWarp);
    window.addEventListener("about-show-timeline", onShowTimeline);
    return () => {
      resizeObserver?.disconnect();
      port.removeEventListener("scroll", onScroll);
      port.removeEventListener("wheel", onWheel);
      window.removeEventListener("cosmic-warp-progress", onWarp);
      window.removeEventListener("about-show-timeline", onShowTimeline);
    };
  }, [wide]);

  if (!wide) return <AboutPreview stacked />;

  return (
    <div
      ref={wrapRef}
      style={{
        height: stageHeight ? stageHeight * (1 + SCROLL_EXTRA) : undefined,
        // cancel the scene's own vertical padding so the sticky stage starts flush
        marginBlock: "calc(-1 * clamp(0.75rem, 2vh, 1.5rem))",
      }}
    >
      <div className="sticky top-0 flex flex-col" style={{ height: stageHeight || undefined }}>
        <AboutPreview showTimeline={step === 1} />
      </div>
    </div>
  );
}
