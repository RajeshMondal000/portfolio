import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

import type { Project } from "../../types";
import { FEATURED_CONFIG } from "./featuredCarousel.config.ts";

/**
 * Phone image viewer: the screenshot opens at several times the screen width.
 * Drag left/right (or up/down) to look around. Tap anywhere to close.
 * Projects with a live demo also get a "Try for yourself" button at the bottom.
 */
export default function MobileImageViewer({ project, onClose }: { project: Project; onClose: () => void }) {
  const scroller = useRef<HTMLDivElement>(null);

  const center = () => {
    const el = scroller.current;
    if (!el) return;
    el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    el.scrollTop = (el.scrollHeight - el.clientHeight) / 2;
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return createPortal(
    <div className="pan-viewer" role="dialog" aria-modal="true" aria-label={project.title} onClick={onClose}>
      <p className="pan-hint">Drag to look around. Tap to close.</p>
      <div ref={scroller} className="pan-scroll">
        <img
          src={project.image}
          alt={project.title}
          draggable={false}
          style={{ width: `${FEATURED_CONFIG.mobileViewer.zoom * 100}vw` }}
          onLoad={center}
        />
      </div>
      {project.demo && (
        <a
          className="pan-try"
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => event.stopPropagation()}
        >
          Try for yourself
        </a>
      )}
    </div>,
    document.body,
  );
}
