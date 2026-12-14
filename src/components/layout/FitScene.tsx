import { useEffect, useRef, useState, type ReactNode } from "react";

/** Shrinks a scene just enough to fit the window, so it never scrolls. */
export default function FitScene({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState({ scale: 1, height: 0 });

  useEffect(() => {
    const inner = ref.current;
    const port = inner?.closest<HTMLElement>("[data-warp-scene-scrollport]");
    if (!inner || !port) return;

    const measure = () => {
      const natural = inner.offsetHeight;
      if (!natural || !port.clientHeight) return;
      const scale = Math.min(1, (port.clientHeight - 32) / natural);
      setFit({ scale, height: Math.floor(natural * scale) });
      port.scrollTop = 0;
    };
    const observer = new ResizeObserver(measure);
    observer.observe(inner);
    observer.observe(port);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="fit-scene" style={{ height: fit.height || undefined }}>
      <div ref={ref} style={{ transform: `scale(${fit.scale})`, transformOrigin: "50% 0" }}>
        {children}
      </div>
    </div>
  );
}
