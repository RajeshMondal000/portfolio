import { useEffect, useRef, useState } from "react";

const REPEAT_MS = 20_000;
const LETTER_MS = 110;

// Tracked from module load, so a title mounted mid-warp knows it has to wait.
let warping = false;
window.addEventListener("cosmic-warp-progress", (event) => {
  warping = (event as CustomEvent).detail.isTransitioning;
});

/** Types the section name once the page has landed, then again every 20 seconds. */
/** `inline` (phones) starts when scrolled into view instead of when a warp lands. */
export default function SectionTitle({ text, inline = false }: { text: string; inline?: boolean }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    let typing = 0;
    let start = 0;
    let repeat = 0;
    const stop = () => {
      window.clearTimeout(start);
      window.clearInterval(typing);
      window.clearInterval(repeat);
    };
    const type = () => {
      let i = 0;
      setCount(0);
      window.clearInterval(typing);
      typing = window.setInterval(() => {
        setCount(++i);
        if (i >= text.length) window.clearInterval(typing);
      }, LETTER_MS);
    };
    // the short delay lets a warp that is just starting cancel it
    const begin = () => {
      stop();
      start = window.setTimeout(() => {
        type();
        repeat = window.setInterval(type, REPEAT_MS);
      }, 200);
    };
    const onWarp = (event: Event) => {
      if ((event as CustomEvent).detail.isTransitioning) {
        stop();
        setCount(0);
      } else begin();
    };
    if (inline) {
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) begin();
        else {
          stop();
          setCount(0);
        }
      });
      if (ref.current) observer.observe(ref.current);
      return () => {
        observer.disconnect();
        stop();
      };
    }
    if (!warping) begin();
    window.addEventListener("cosmic-warp-progress", onWarp);
    return () => {
      stop();
      window.removeEventListener("cosmic-warp-progress", onWarp);
    };
  }, [text, inline]);

  return (
    <h2 ref={ref} className={`section-title ${inline ? "section-title--inline" : ""}`} aria-label={text}>
      <span aria-hidden="true">{text.slice(0, count)}</span>
    </h2>
  );
}
