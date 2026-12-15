import { useEffect, useRef, type ReactNode } from "react";

/**
 * An endless carousel. The items are rendered three times and the view is kept
 * in the middle copy, so it can turn forever in either direction. The wheel
 * turns it while the pointer is over it; elsewhere the wheel warps as usual.
 *
 * Wheel scrolling is stepped, one gesture per step:
 *   1. the rail settles on a card -> only its image is shown (focus),
 *   2. next scroll -> the card gets "is-center" (image tilts, line draws,
 *      description appears),
 *   3. next scroll -> "is-center" is removed (rewind) and the rail moves on.
 * Scrolling backwards walks the same steps in reverse. Touch scrolling
 * reveals the description as soon as the rail settles.
 */
export default function ProjectRail({ items }: { items: ReactNode[] }) {
  const railRef = useRef<HTMLDivElement>(null);
  const count = items.length;

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const cards = Array.from(rail.children) as HTMLElement[];
    cards.forEach((card, i) => {
      if (i >= count && i < count * 2) return;
      card.setAttribute("aria-hidden", "true");
      card.querySelectorAll("a").forEach((a) => (a.tabIndex = -1));
    });

    let position = 0;
    let target = 0;
    let frame = 0;
    let ready = false;
    let settleTimer = 0;
    let lastProgrammatic = 0;
    let centered: HTMLElement | null = null;
    let detail = false; // is the settled card showing its description?
    let wheelMode = false; // last input was the wheel (stepped) vs touch
    let stepTimer = 0;
    let lockUntil = 0; // ignores trackpad inertia after a step
    const hasDesc = (card: HTMLElement) => !!card.querySelector(".proj-desc");

    // Geometry is measured once per resize instead of on every animation frame.
    let centers: number[] = [];
    let half = 0;
    let loop = 0;
    const measure = () => {
      half = rail.clientWidth / 2;
      centers = cards.map((card) => card.offsetLeft + card.offsetWidth / 2 - half);
      loop = cards[count].offsetLeft - cards[0].offsetLeft;
    };
    const centerOf = (card: HTMLElement) => centers[cards.indexOf(card)];

    // Jump by exactly one copy when leaving the middle; it looks identical.
    const wrap = (value: number) => {
      const home = centers[count];
      if (value < home - loop / 2) return loop;
      if (value > home + loop / 2) return -loop;
      return 0;
    };

    // Cards curve away from the centre, like the front of a turning wheel.
    const curve = () => {
      const left = rail.scrollLeft;
      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        const d = Math.max(-1.3, Math.min(1.3, (centers[i] - left) / half));
        card.style.transform = `perspective(1400px) translateY(${d * d * 22}px) rotateY(${-d * 22}deg) scale(${1 - d * d * 0.1})`;
        card.style.opacity = String(1 - d * d * 0.25);
      }
    };

    let lastFrame = 0;
    const glide = (now: number) => {
      const dt = Math.min(48, lastFrame ? now - lastFrame : 16);
      lastFrame = now;
      lastProgrammatic = now;
      position += (target - position) * (1 - Math.exp(-dt / 95)); // same feel at any refresh rate
      if (Math.abs(target - position) < 0.5) position = target;
      const shift = wrap(position);
      position += shift;
      target += shift;
      rail.scrollLeft = position;
      curve();
      frame = position === target ? 0 : requestAnimationFrame(glide);
      if (!frame) lastFrame = 0;
    };

    const showDetail = () => {
      if (!centered) return;
      detail = true;
      centered.classList.add("is-center");
      rail.classList.add("has-detail"); // side cards fade out meanwhile
    };
    const hideDetail = () => {
      detail = false;
      centered?.classList.remove("is-center");
      rail.classList.remove("has-detail");
    };

    // Rail stopped: snap to the nearest card and mark it as the settled one.
    const settle = () => {
      settleTimer = 0;
      let best = cards[0];
      let bestDistance = Infinity;
      for (let i = 0; i < cards.length; i++) {
        const distance = Math.abs(centers[i] - rail.scrollLeft);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = cards[i];
        }
      }
      centered = best;
      detail = false;
      rail.classList.add("has-center");
      if (!wheelMode && hasDesc(best)) showDetail(); // touch: reveal straight away
      position = rail.scrollLeft;
      target = centerOf(best);
      if (Math.abs(target - position) > 1 && !frame) frame = requestAnimationFrame(glide);
    };

    // The user moved the rail: rewind the settled card and wait for it to stop.
    const unsettle = (delay = 450) => {
      if (centered) {
        centered.classList.remove("is-center");
        rail.classList.remove("has-center", "has-detail");
        centered = null;
      }
      detail = false;
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(settle, delay);
    };

    // Glide to the neighbouring card (dir = +1 next, -1 previous).
    const goTo = (dir: number) => {
      if (!centered) return;
      const next = cards[cards.indexOf(centered) + dir];
      if (!next) return;
      position = rail.scrollLeft;
      target = centerOf(next);
      unsettle(650);
      if (!frame) frame = requestAnimationFrame(glide);
    };

    const onScroll = () => {
      if (!ready || !rail.clientWidth) return;
      if (performance.now() - lastProgrammatic > 120) {
        wheelMode = false;
        unsettle(); // native/touch scrolling
      }
      if (!frame) {
        const shift = wrap(rail.scrollLeft);
        if (shift) {
          lastProgrammatic = performance.now();
          rail.scrollLeft += shift;
        }
        position = target = rail.scrollLeft;
      }
      curve();
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      event.preventDefault();
      event.stopPropagation();
      wheelMode = true;
      const raw = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      const now = performance.now();
      if (now < lockUntil || Math.abs(raw) < 4 || !centered) return;
      lockUntil = now + 850;
      const dir = raw > 0 ? 1 : -1;
      if (dir > 0 && !detail && hasDesc(centered)) showDetail(); // image -> description
      else if (dir < 0 && detail) hideDetail(); // description -> image
      else if (detail) {
        hideDetail(); // quick rewind first, then swipe to the neighbour
        lockUntil = now + 1000;
        stepTimer = window.setTimeout(() => goTo(dir), 260);
      } else goTo(dir);
    };

    const observer = new ResizeObserver(() => {
      if (!rail.clientWidth) return;
      const first = !ready;
      measure();
      if (first) position = target = centers[count];
      ready = true;
      lastProgrammatic = performance.now();
      rail.scrollLeft = position;
      curve();
      if (first) settleTimer = window.setTimeout(settle, 600); // reveal the first card once loaded
    });
    observer.observe(rail);
    rail.addEventListener("wheel", onWheel, { passive: false });
    rail.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settleTimer);
      window.clearTimeout(stepTimer);
      observer.disconnect();
      rail.removeEventListener("wheel", onWheel);
      rail.removeEventListener("scroll", onScroll);
    };
  }, [count]);

  return (
    <div ref={railRef} className="project-rail">
      {[0, 1, 2].flatMap((copy) =>
        items.map((item, i) => (
          <div key={`${copy}-${i}`} className="rail-item">{item}</div>
        )),
      )}
    </div>
  );
}
