import { useEffect, useRef, type ReactNode } from "react";

/**
 * An endless carousel. The items are rendered three times and the view is kept
 * in the middle copy, so it can turn forever in either direction. The wheel
 * turns it while the pointer is over it; elsewhere the wheel warps as usual.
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

    const centerOf = (card: HTMLElement) => card.offsetLeft + card.offsetWidth / 2 - rail.clientWidth / 2;

    // Jump by exactly one copy when leaving the middle; it looks identical.
    const wrap = (value: number) => {
      const loop = cards[count].offsetLeft - cards[0].offsetLeft;
      const home = centerOf(cards[count]);
      if (value < home - loop / 2) return loop;
      if (value > home + loop / 2) return -loop;
      return 0;
    };

    // Cards curve away from the centre, like the front of a turning wheel.
    const curve = () => {
      const half = rail.clientWidth / 2;
      for (const card of cards) {
        const d = Math.max(-1.3, Math.min(1.3, (centerOf(card) - rail.scrollLeft) / half));
        card.style.transform = `perspective(1400px) translateY(${d * d * 22}px) rotateY(${-d * 22}deg) scale(${1 - d * d * 0.1})`;
        card.style.opacity = String(1 - d * d * 0.25);
      }
    };

    const onScroll = () => {
      if (!ready || !rail.clientWidth) return;
      if (!frame) {
        const shift = wrap(rail.scrollLeft);
        if (shift) rail.scrollLeft += shift;
        position = target = rail.scrollLeft;
      }
      curve();
    };

    const glide = () => {
      position += (target - position) * 0.12;
      if (Math.abs(target - position) < 0.5) position = target;
      const shift = wrap(position);
      position += shift;
      target += shift;
      rail.scrollLeft = position;
      curve();
      frame = position === target ? 0 : requestAnimationFrame(glide);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      event.preventDefault();
      event.stopPropagation();
      const raw = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      target += (event.deltaMode === 1 ? raw * 16 : raw) * 1.2;
      if (!frame) frame = requestAnimationFrame(glide);
    };

    const observer = new ResizeObserver(() => {
      if (!rail.clientWidth) return;
      if (!ready) position = target = centerOf(cards[count]);
      ready = true;
      rail.scrollLeft = position;
      curve();
    });
    observer.observe(rail);
    rail.addEventListener("wheel", onWheel, { passive: false });
    rail.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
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
