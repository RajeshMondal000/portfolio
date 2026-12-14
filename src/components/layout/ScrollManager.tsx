import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/**
 * Controls scroll restoration on regular routes.
 *
 * The homepage is deliberately excluded: its hash links select full-screen
 * scenes through WarpSceneNavigator and must never call scrollIntoView().
 */
export default function ScrollManager() {
  const { key, pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const positions = useRef(new Map<string, number>());
  const previousPath = useRef<string | null>(null);
  const entry = `${key}:${pathname}${hash}`;

  useEffect(() => {
    window.history.scrollRestoration = "manual";
  }, []);

  useLayoutEffect(() => {
    const savePosition = () => positions.current.set(entry, window.scrollY);

    window.addEventListener("scroll", savePosition, { passive: true });
    return () => window.removeEventListener("scroll", savePosition);
  }, [entry]);

  useLayoutEffect(() => {
    const samePage = previousPath.current === pathname;
    previousPath.current = pathname;

    // Home is not a scrolling document. The scene navigator reacts to `hash`
    // changes and performs a warp to the requested destination instead.
    if (pathname === "/") return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const behavior: ScrollBehavior =
      samePage && !reduceMotion ? "smooth" : "instant";

    const saved = positions.current.get(entry);

    if (navigationType === "POP" && saved !== undefined) {
      window.scrollTo({ top: saved, behavior: "instant" });
      return;
    }

    const target = hash ? document.getElementById(hash.slice(1)) : null;

    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior });
    } else {
      window.scrollTo({ top: 0, behavior });
    }
  }, [entry, pathname, hash, navigationType]);

  return null;
}
