import { useEffect, useRef } from "react";

import AboutPreview from "../about-preview/AboutPreview";
import AboutSection from "./AboutSection";

/**
 * One scene: the About preview fills the first screen, the timeline continues
 * underneath. The scene scrolls natively; the warp only happens at its end.
 */
export default function AboutScene() {
  const introRef = useRef<HTMLDivElement>(null);

  // The preview is exactly one screen tall on desktop (the scene's scroll area).
  useEffect(() => {
    const intro = introRef.current;
    if (!intro) return;
    const port = intro.closest<HTMLElement>("[data-warp-scene-scrollport]");
    const phone = window.matchMedia("(max-width: 767px)");
    const measure = () => {
      intro.style.minHeight = !phone.matches && port?.clientHeight ? `${port.clientHeight}px` : "";
    };
    measure();
    const observer = port && typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (port) observer?.observe(port);
    window.addEventListener("resize", measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <>
      <div ref={introRef} className="flex flex-col">
        <AboutPreview />
      </div>
      <AboutSection />
    </>
  );
}
