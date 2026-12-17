import SectionTitle from "../common/SectionTitle";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

import { WARP_DURATION_MS, warpEase } from "../background/warp";
import type { SectionId } from "../../constants/sections";

type WarpScene = {
  id: string;
  label: string;
  environmentId: string;
  anchorHash?: string;
  sectionId: SectionId | null;
  content: ReactNode;
};

interface WarpSceneNavigatorProps {
  scenes: WarpScene[];
}

interface TransitionPair {
  from: number;
  to: number;
}

interface TouchStartState {
  y: number;
  scrollTop: number;
  maxScroll: number;
}

interface WarpProgressDetail {
  fromId: string;
  toId: string;
  progress: number;
  isTransitioning: boolean;
  /** "morph" = simple crossfade used on phones instead of the warp. */
  mode?: "warp" | "morph";
}

const MOBILE_MORPH_MS = 1000;
const isMobileViewport = () =>
  typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;

const WHEEL_THRESHOLD = 46;
const TOUCH_THRESHOLD = 68;
const WHEEL_RESET_MS = 170;

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function smoothstep(edge0: number, edge1: number, value: number) {
  const t = clamp01((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function getInitialSceneIndex(scenes: WarpScene[], hash: string) {
  const anchor = hash.replace(/^#/, "").toLowerCase();
  if (!anchor) return 0;
  const match = scenes.findIndex((scene) => scene.anchorHash?.toLowerCase() === anchor);
  return match >= 0 ? match : 0;
}

function dispatchWarpProgress(detail: WarpProgressDetail) {
  window.dispatchEvent(new CustomEvent<WarpProgressDetail>("cosmic-warp-progress", { detail }));
}

function dispatchActiveScene(scene: WarpScene) {
  window.dispatchEvent(
    new CustomEvent("cosmic-scene-active", {
      detail: {
        sceneId: scene.id,
        sectionId: scene.sectionId,
        environmentId: scene.environmentId,
      },
    }),
  );
}

function getSceneElement(root: HTMLElement, index: number) {
  return root.querySelector<HTMLElement>(`[data-warp-scene-index="${index}"]`);
}

function getScrollport(root: HTMLElement, index: number) {
  return getSceneElement(root, index)?.querySelector<HTMLElement>("[data-warp-scene-scrollport]") ?? null;
}

function isVerticallyScrollable(scrollport: HTMLElement) {
  const overflowY = window.getComputedStyle(scrollport).overflowY;
  return overflowY === "auto" || overflowY === "scroll";
}

function canScrollInside(scrollport: HTMLElement | null, direction: number) {
  if (!scrollport || !isVerticallyScrollable(scrollport)) return false;
  const maxScroll = scrollport.scrollHeight - scrollport.clientHeight;
  if (maxScroll <= 2) return false;
  return direction > 0 ? scrollport.scrollTop < maxScroll - 2 : scrollport.scrollTop > 2;
}

function applyForegroundWarp(root: HTMLElement, from: number, to: number, progress: number, morph = false) {
  const outgoing = getSceneElement(root, from);
  const incoming = getSceneElement(root, to);
  if (!outgoing || !incoming) return;

  if (morph) {
    // Phones: no zoom or blur. The old content fades out while the new fades in
    // as the background morphs between environments.
    outgoing.style.opacity = String(1 - smoothstep(0, 0.5, progress));
    outgoing.style.transform = "none";
    outgoing.style.filter = "none";
    const arrive = smoothstep(0.4, 1, progress);
    incoming.style.opacity = String(arrive);
    incoming.style.transform = `translateY(${((1 - arrive) * 10).toFixed(2)}px)`;
    incoming.style.filter = "none";
    return;
  }

  // Content lives inside space: the old scene rushes past the camera while
  // the new one approaches from deep in the distance.
  const leave = smoothstep(0.04, 0.55, progress);
  const arrive = smoothstep(0.45, 0.98, progress);

  outgoing.style.opacity = String(1 - leave);
  outgoing.style.transform = `scale(${1 + leave ** 2 * 1.8})`;
  outgoing.style.filter = `blur(${leave * 10}px)`;

  incoming.style.opacity = String(arrive);
  incoming.style.transform = `scale(${0.3 + arrive * 0.7})`;
  incoming.style.filter = `blur(${(1 - arrive) * 8}px)`;
}

const MOBILE_TITLES: Record<string, string> = {
  about: "About",
  "featured-projects": "Projects",
  resume: "Resume",
  contact: "Contact",
};

/** Where the phone was scrolled to, so coming back from a project page returns there (not to the hero). */
let savedMobilePosition: { index: number; offset: number } | null = null;

export default function WarpSceneNavigator({ scenes }: WarpSceneNavigatorProps) {
  const location = useLocation();
  const navigationType = useNavigationType();
  const rootRef = useRef<HTMLDivElement>(null);
  const initialSceneIndex = getInitialSceneIndex(scenes, location.hash);
  const activeIndexRef = useRef(initialSceneIndex);
  const transitioningRef = useRef(false);
  const transitionFrameRef = useRef<number | null>(null);
  const initialFrameRef = useRef<number | null>(null);
  const queuedTargetRef = useRef<number | null>(null);
  const wheelDeltaRef = useRef(0);
  const wheelResetRef = useRef<number | null>(null);
  const wheelReleaseRef = useRef<number | null>(null);
  const wheelMomentumBlockRef = useRef(false);
  const touchStartRef = useRef<TouchStartState | null>(null);
  const mobileInitRef = useRef(false);
  const alignTimerRef = useRef(0);
  const scenesRef = useRef(scenes);
  const navigateToSceneRef = useRef<(targetIndex: number) => void>(() => {});
  const [activeIndex, setActiveIndex] = useState(initialSceneIndex);
  // Phones: no warp, no morph, no scene swapping. All scenes are stacked in one
  // native vertical scroll, and the background stays out of the way.
  const [mobile, setMobile] = useState(isMobileViewport);
  useEffect(() => {
    scenesRef.current = scenes;
  }, [scenes]);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const onChange = () => setMobile(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  const [transitionPair, setTransitionPair] = useState<TransitionPair | null>(null);
  // Scenes are mounted on first visit (or in idle time), then kept mounted.
  const [mounted, setMounted] = useState<Set<number>>(() => new Set([initialSceneIndex]));
  const mountedSceneIndices = new Set(mounted);
  mountedSceneIndices.add(activeIndex);
  if (transitionPair) {
    mountedSceneIndices.add(transitionPair.from);
    mountedSceneIndices.add(transitionPair.to);
  }

  const scrollToScene = useCallback((index: number, smooth: boolean) => {
    const root = rootRef.current;
    const el = root?.querySelector<HTMLElement>(`[data-mobile-scene="${index}"]`);
    if (!root || !el) return;
    setMounted((prev) => (prev.has(index) ? prev : new Set(prev).add(index)));
    root.scrollTo({ top: el.offsetTop, behavior: smooth ? "smooth" : "instant" });
    // Sections that mount while scrolling can shift offsets; re-align once settled.
    window.clearTimeout(alignTimerRef.current);
    alignTimerRef.current = window.setTimeout(() => {
      const target = root.querySelector<HTMLElement>(`[data-mobile-scene="${index}"]`);
      if (target && Math.abs(root.scrollTop - target.offsetTop) > 6) {
        root.scrollTo({ top: target.offsetTop, behavior: "instant" });
      }
    }, smooth ? 1100 : 250);
  }, []);

  const navigateToScene = useCallback((targetIndex: number) => {
    const target = Math.max(0, Math.min(scenes.length - 1, targetIndex));
    const from = activeIndexRef.current;

    if (isMobileViewport()) {
      scrollToScene(target, true);
      return;
    }

    if (transitioningRef.current) {
      queuedTargetRef.current = target;
      return;
    }
    if (target === from) return;

    const fromScene = scenes[from];
    const toScene = scenes[target];
    if (!fromScene || !toScene) return;

    // A reduced-motion preference skips the cinematic animation but still
    // performs the same one-scene-at-a-time navigation.
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      activeIndexRef.current = target;
      setActiveIndex(target);
      setTransitionPair(null);
      dispatchWarpProgress({
        fromId: toScene.environmentId,
        toId: toScene.environmentId,
        progress: 1,
        isTransitioning: false,
      });
      dispatchActiveScene(toScene);
      return;
    }

    transitioningRef.current = true;
    const morph = isMobileViewport();
    const mode = morph ? "morph" : "warp";
    // Prewarm both environments before the visible transition begins. The
    // background caches their nebula textures and star fields on this event.
    dispatchWarpProgress({
      fromId: fromScene.environmentId,
      toId: toScene.environmentId,
      progress: 0,
      isTransitioning: true,
      mode,
    });
    dispatchActiveScene(toScene);
    setTransitionPair({ from, to: target });

    const startAnimation = () => {
      const root = rootRef.current;
      if (!root) {
        transitioningRef.current = false;
        setTransitionPair(null);
        return;
      }

      let startTime = 0;
      const tick = (now: number) => {
        if (!startTime) startTime = now;
        const raw = clamp01((now - startTime) / (morph ? MOBILE_MORPH_MS : WARP_DURATION_MS));
        const progress = morph ? smoothstep(0, 1, raw) : warpEase(raw);

        applyForegroundWarp(root, from, target, progress, morph);
        dispatchWarpProgress({
          fromId: fromScene.environmentId,
          toId: toScene.environmentId,
          progress,
          isTransitioning: raw < 1,
          mode,
        });

        if (raw < 1) {
          transitionFrameRef.current = window.requestAnimationFrame(tick);
          return;
        }

        const outgoing = getSceneElement(root, from);
        if (outgoing?.contains(document.activeElement)) {
          getScrollport(root, target)?.focus({ preventScroll: true });
        }

        activeIndexRef.current = target;
        setActiveIndex(target);
        setTransitionPair(null);
        transitioningRef.current = false;
        dispatchActiveScene(toScene);

        // Trackpad/mouse-wheel inertia can continue after the destination lands.
        // Require a short quiet interval before accepting the next wheel gesture.
        wheelMomentumBlockRef.current = true;
        if (wheelReleaseRef.current !== null) window.clearTimeout(wheelReleaseRef.current);
        wheelReleaseRef.current = window.setTimeout(() => {
          wheelMomentumBlockRef.current = false;
          wheelDeltaRef.current = 0;
        }, 260);

        const queued = queuedTargetRef.current;
        queuedTargetRef.current = null;
        if (queued !== null && queued !== target) {
          transitionFrameRef.current = window.requestAnimationFrame(() => navigateToSceneRef.current(queued));
        }
      };

      transitionFrameRef.current = window.requestAnimationFrame(tick);
    };

    // Let React reveal the incoming scene before the first animation frame.
    transitionFrameRef.current = window.requestAnimationFrame(startAnimation);
  }, [scenes, scrollToScene]);

  useEffect(() => {
    navigateToSceneRef.current = navigateToScene;
  }, [navigateToScene]);

  // The page is a viewport, not a long document. Only the active scene may
  // scroll internally when its own content is taller than the available area.
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const previous = {
      htmlOverflow: html.style.overflow,
      bodyOverflow: body.style.overflow,
      bodyOverscroll: body.style.overscrollBehavior,
    };

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.overscrollBehavior = "none";
    window.scrollTo({ top: 0, behavior: "instant" });

    return () => {
      html.style.overflow = previous.htmlOverflow;
      body.style.overflow = previous.bodyOverflow;
      body.style.overscrollBehavior = previous.bodyOverscroll;
      if (transitionFrameRef.current !== null) {
        window.cancelAnimationFrame(transitionFrameRef.current);
      }
      if (initialFrameRef.current !== null) {
        window.cancelAnimationFrame(initialFrameRef.current);
      }
      if (wheelResetRef.current !== null) window.clearTimeout(wheelResetRef.current);
      if (wheelReleaseRef.current !== null) window.clearTimeout(wheelReleaseRef.current);
    };
  }, []);

  // Publish the initial scene after Background has subscribed to the event.
  useEffect(() => {
    initialFrameRef.current = window.requestAnimationFrame(() => {
      const scene = scenes[activeIndexRef.current];
      if (!scene) return;
      dispatchWarpProgress({
        fromId: scene.environmentId,
        toId: scene.environmentId,
        progress: 1,
        isTransitioning: false,
      });
      dispatchActiveScene(scene);
    });
  }, [scenes]);

  // Navbar hash links (About, Resume, Contact) navigate to their corresponding
  // scene without invoking the browser's native scroll-to-anchor behaviour.
  useEffect(() => {
    if (location.pathname !== "/") return;
    const target = getInitialSceneIndex(scenes, location.hash);
    if (target !== activeIndexRef.current) {
      navigateToScene(target);
    }
  }, [location.pathname, location.hash, navigateToScene, scenes]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const onWheel = (event: WheelEvent) => {
      if (isMobileViewport()) return;
      if (!root.contains(event.target as Node)) return;
      if (event.ctrlKey || Math.abs(event.deltaY) < 0.5) return;

      if (transitioningRef.current) {
        event.preventDefault();
        return;
      }

      if (wheelMomentumBlockRef.current) {
        event.preventDefault();
        if (wheelReleaseRef.current !== null) window.clearTimeout(wheelReleaseRef.current);
        wheelReleaseRef.current = window.setTimeout(() => {
          wheelMomentumBlockRef.current = false;
          wheelDeltaRef.current = 0;
        }, 260);
        return;
      }

      const direction = event.deltaY > 0 ? 1 : -1;
      const scrollport = getScrollport(root, activeIndexRef.current);

      // Long scenes (notably About and Resume) keep their own isolated content
      // scroll. Once that scene reaches its edge, the same gesture warps away.
      if (canScrollInside(scrollport, direction)) {
        wheelDeltaRef.current = 0;
        return;
      }

      event.preventDefault();
      const normalizedDelta = event.deltaMode === WheelEvent.DOM_DELTA_LINE
        ? event.deltaY * 16
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
          ? event.deltaY * window.innerHeight
          : event.deltaY;
      wheelDeltaRef.current += normalizedDelta;

      if (wheelResetRef.current !== null) window.clearTimeout(wheelResetRef.current);
      wheelResetRef.current = window.setTimeout(() => {
        wheelDeltaRef.current = 0;
      }, WHEEL_RESET_MS);

      if (Math.abs(wheelDeltaRef.current) >= WHEEL_THRESHOLD) {
        const nextDirection = wheelDeltaRef.current > 0 ? 1 : -1;
        wheelDeltaRef.current = 0;
        navigateToScene(activeIndexRef.current + nextDirection);
      }
    };

    const onTouchStart = (event: TouchEvent) => {
      if (!root.contains(event.target as Node) || event.touches.length !== 1) {
        touchStartRef.current = null;
        return;
      }
      const scrollport = getScrollport(root, activeIndexRef.current);
      const canScroll = scrollport !== null && isVerticallyScrollable(scrollport);
      touchStartRef.current = {
        y: event.touches[0].clientY,
        scrollTop: canScroll ? scrollport.scrollTop : 0,
        maxScroll: canScroll ? Math.max(0, scrollport.scrollHeight - scrollport.clientHeight) : 0,
      };
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (isMobileViewport()) return;
      const start = touchStartRef.current;
      touchStartRef.current = null;
      if (!start || !root.contains(event.target as Node) || transitioningRef.current) return;
      const touch = event.changedTouches[0];
      if (!touch) return;

      const fingerDelta = start.y - touch.clientY;
      if (Math.abs(fingerDelta) < TOUCH_THRESHOLD) return;
      const direction = fingerDelta > 0 ? 1 : -1;

      // If the gesture began before the active scene reached its own edge,
      // allow the browser to scroll that scene rather than changing scenes.
      const canScrollAtGestureStart = start.maxScroll > 2 && (
        direction > 0 ? start.scrollTop < start.maxScroll - 2 : start.scrollTop > 2
      );
      if (canScrollAtGestureStart) return;

      navigateToScene(activeIndexRef.current + direction);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (isMobileViewport()) return;
      if (!root.contains(event.target as Node)) return;
      if (transitioningRef.current) {
        event.preventDefault();
        return;
      }
      const target = event.target as HTMLElement;
      if (target.isContentEditable || target.closest("input, textarea, select, button, a, [role='button']")) return;

      let direction = 0;
      if (event.key === "ArrowDown" || event.key === "PageDown") direction = 1;
      if (event.key === "ArrowUp" || event.key === "PageUp") direction = -1;
      if (event.key === "Home") direction = -99;
      if (event.key === "End") direction = 99;
      if (event.key === " ") direction = event.shiftKey ? -1 : 1;
      if (!direction) return;

      event.preventDefault();
      const scrollport = getScrollport(root, activeIndexRef.current);
      const pageDirection = direction === 99 || direction === -99 ? direction : direction;
      if (pageDirection === 99) {
        navigateToScene(scenes.length - 1);
        return;
      }
      if (pageDirection === -99) {
        navigateToScene(0);
        return;
      }

      if (canScrollInside(scrollport, pageDirection)) {
        scrollport?.scrollBy({
          top: pageDirection * Math.max(160, window.innerHeight * 0.72),
          behavior: "smooth",
        });
        return;
      }
      navigateToScene(activeIndexRef.current + pageDirection);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    root.addEventListener("touchstart", onTouchStart, { passive: true });
    root.addEventListener("touchend", onTouchEnd, { passive: true });
    root.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("wheel", onWheel);
      root.removeEventListener("touchstart", onTouchStart);
      root.removeEventListener("touchend", onTouchEnd);
      root.removeEventListener("keydown", onKeyDown);
    };
  }, [navigateToScene, scenes]);

  // After the hero animation has settled, mount the remaining scenes one at a
  // time during idle periods so later warps do not pay the mounting cost.
  useEffect(() => {
    let cancelled = false;
    let timer = 0;
    const queue = scenes.map((_, i) => i);
    const idle = (cb: () => void) => {
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(cb, { timeout: 3000 });
      } else {
        window.setTimeout(cb, 300);
      }
    };
    const step = () => {
      if (cancelled) return;
      const i = queue.shift();
      if (i === undefined) return;
      setMounted((prev) => (prev.has(i) ? prev : new Set(prev).add(i)));
      timer = window.setTimeout(() => idle(step), 800);
    };
    timer = window.setTimeout(() => idle(step), 4500);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [scenes]);

  // Mobile: follow the hash (nav links) with a plain scroll, no animation layers.
  useEffect(() => {
    if (!mobile || location.pathname !== "/") return;
    const target = getInitialSceneIndex(scenesRef.current, location.hash);
    const first = !mobileInitRef.current;
    mobileInitRef.current = true;

    // Back from a project page (browser back / swipe back): return to where the person was.
    const saved = savedMobilePosition;
    const root = rootRef.current;
    if (first && navigationType === "POP" && !location.hash && saved && root) {
      let moved = false;
      const onTouch = () => { moved = true; };
      root.addEventListener("touchstart", onTouch, { once: true, passive: true });
      root.style.visibility = "hidden";
      activeIndexRef.current = saved.index;
      setActiveIndex(saved.index);
      setMounted((prev) => {
        const next = new Set(prev);
        for (let i = 0; i <= Math.min(saved.index + 1, scenesRef.current.length - 1); i++) next.add(i);
        return next;
      });
      const apply = () => {
        if (moved) return;
        const el = root.querySelector<HTMLElement>(`[data-mobile-scene="${saved.index}"]`);
        if (el) root.scrollTo({ top: el.offsetTop + saved.offset, behavior: "instant" });
      };
      const timers = [
        window.setTimeout(() => { apply(); root.style.visibility = ""; }, 120),
        window.setTimeout(apply, 450),
        window.setTimeout(apply, 900),
      ];
      return () => {
        timers.forEach((id) => window.clearTimeout(id));
        root.removeEventListener("touchstart", onTouch);
        root.style.visibility = "";
      };
    }

    if (first && target === 0) return;
    const frame = window.requestAnimationFrame(() => scrollToScene(target, !first));
    return () => window.cancelAnimationFrame(frame);
  }, [mobile, location.pathname, location.hash, location.key, navigationType, scrollToScene]);

  // Mobile: remember the scroll position (scene + offset inside it) for "back from project page".
  useEffect(() => {
    if (!mobile) return;
    const root = rootRef.current;
    if (!root) return;
    let raf = 0;
    const save = () => {
      raf = 0;
      const index = activeIndexRef.current;
      const el = root.querySelector<HTMLElement>(`[data-mobile-scene="${index}"]`);
      if (el && root.style.visibility !== "hidden") savedMobilePosition = { index, offset: root.scrollTop - el.offsetTop };
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(save);
    };
    root.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      root.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [mobile]);

  // Mobile: track which section is under the middle of the screen, and mount
  // sections shortly before they scroll into view.
  useEffect(() => {
    if (!mobile) return;
    const root = rootRef.current;
    if (!root) return;
    const sections = root.querySelectorAll<HTMLElement>("[data-mobile-scene]");
    const activeObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const index = Number((entry.target as HTMLElement).dataset.mobileScene);
        if (index === activeIndexRef.current) continue;
        activeIndexRef.current = index;
        setActiveIndex(index);
        dispatchActiveScene(scenesRef.current[index]);
      }
    }, { root, rootMargin: "-45% 0px -45% 0px" });
    const mountObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const index = Number((entry.target as HTMLElement).dataset.mobileScene);
        setMounted((prev) => (prev.has(index) ? prev : new Set(prev).add(index)));
      }
    }, { root, rootMargin: "120% 0px 120% 0px" });
    sections.forEach((section) => {
      activeObserver.observe(section);
      mountObserver.observe(section);
    });
    return () => {
      activeObserver.disconnect();
      mountObserver.disconnect();
    };
  }, [mobile]);

  // Mobile: sections are at least one screen tall (kept in a CSS variable).
  useEffect(() => {
    if (!mobile) return;
    const root = rootRef.current;
    if (!root) return;
    const update = () => root.style.setProperty("--scene-h", `${root.clientHeight}px`);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [mobile]);

  if (mobile) {
    return (
      <div
        ref={rootRef}
        className="warp-scene-navigator warp-mobile"
        aria-label="Portfolio sections"
      >
        {scenes.map((scene, index) => (
          <section
            key={scene.id}
            data-mobile-scene={index}
            className="mobile-scene"
            aria-label={scene.label}
          >
            {MOBILE_TITLES[scene.id] && <SectionTitle text={MOBILE_TITLES[scene.id]} inline />}
            {mountedSceneIndices.has(index) && (
              <div className="warp-scene-content">{scene.content}</div>
            )}
          </section>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      className="warp-scene-navigator"
      aria-label="Portfolio sections"
      tabIndex={0}
    >
      {scenes.map((scene, index) => {
        const isCurrent = index === activeIndex;
        const isInTransition = transitionPair !== null && (
          index === transitionPair.from || index === transitionPair.to
        );
        const isVisible = isCurrent || isInTransition;
        const isIncoming = transitionPair?.to === index;

        return (
          <div
            key={scene.id}
            data-warp-scene-index={index}
            className="warp-scene"
            aria-label={scene.label}
            aria-hidden={!isCurrent}
            style={{
              display: isVisible ? "grid" : "none",
              opacity: transitionPair ? (isIncoming ? 0 : 1) : 1,
              transform: transitionPair && isIncoming && !isMobileViewport() ? "scale(0.3)" : "scale(1)",
              filter: transitionPair && isIncoming && !isMobileViewport() ? "blur(8px)" : "blur(0px)",
              pointerEvents: transitionPair ? "none" : isCurrent ? "auto" : "none",
              zIndex: isIncoming ? 2 : 1,
            }}
          >
            {(isVisible || mountedSceneIndices.has(index)) && (
            <div
              data-warp-scene-scrollport
              className="warp-scene-scrollport"
              role="region"
              aria-label={scene.label}
              tabIndex={-1}
            >
              <div className="warp-scene-content">{scene.content}</div>
            </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export type { WarpScene };
