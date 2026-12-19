import { Outlet, useLocation } from "react-router-dom";
import { useCallback, useEffect, useRef, useState } from "react";

import Background from "../components/background/Background";
import DepthLayer from "../components/background/DepthLayer";
import CosmicAudioController from "../components/audio/CosmicAudioController";
import { WARP_DURATION_MS, warpEase } from "../components/background/warp";
import Navbar from "../components/common/Navbar";
import Footer from "../components/footer/Footer";

type CosmicWarpProgressDetail = {
  fromId: string;
  toId: string;
  progress: number;
  isTransitioning: boolean;
};

type CosmicSceneActiveDetail = {
  environmentId?: string;
};

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function isProjectRoute(pathname: string) {
  return pathname.toLowerCase().startsWith("/projects");
}

function environmentForLocation(pathname: string, hash: string) {
  if (isProjectRoute(pathname)) return "frontier";

  switch (hash.replace(/^#/, "").toLowerCase()) {
    case "featured-projects": return "frontier";
    case "about": return "discovery";
    case "resume": return "archive";
    case "contact": return "horizon";
    default: return "origin";
  }
}

function dispatchWarpProgress(detail: CosmicWarpProgressDetail) {
  window.dispatchEvent(
    new CustomEvent<CosmicWarpProgressDetail>("cosmic-warp-progress", { detail }),
  );
}

/**
 * The background canvas stays mounted between routes. This controller uses
 * that persistent renderer to perform the same warp when leaving the
 * full-screen homepage for /projects (or returning from a project route).
 */
export default function MainLayout() {
  const location = useLocation();
  const { pathname, hash } = location;
  const isHomePage = pathname === "/";

  const currentEnvironmentRef = useRef(environmentForLocation(pathname, hash));
  const previousPathRef = useRef(pathname);
  const pendingReturnFromRef = useRef<string | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const finishTimerRef = useRef<number | null>(null);
  const [routeWarping, setRouteWarping] = useState(false);

  const startRouteWarp = useCallback((fromId: string, toId: string) => {
    if (animationFrameRef.current !== null) {
      window.cancelAnimationFrame(animationFrameRef.current);
    }
    if (finishTimerRef.current !== null) {
      window.clearTimeout(finishTimerRef.current);
    }

    currentEnvironmentRef.current = toId;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Phones never warp between routes either.
    if (reduceMotion || window.matchMedia("(max-width: 767px)").matches) {
      dispatchWarpProgress({ fromId: toId, toId, progress: 1, isTransitioning: false });
      setRouteWarping(false);
      return;
    }

    setRouteWarping(true);
    dispatchWarpProgress({ fromId, toId, progress: 0, isTransitioning: true });

    let startTime = 0;
    const tick = (now: number) => {
      if (!startTime) startTime = now;
      const rawProgress = clamp01((now - startTime) / WARP_DURATION_MS);
      const progress = warpEase(rawProgress);

      dispatchWarpProgress({
        fromId,
        toId,
        progress,
        isTransitioning: rawProgress < 1,
      });

      if (rawProgress < 1) {
        animationFrameRef.current = window.requestAnimationFrame(tick);
        return;
      }

      animationFrameRef.current = null;
      dispatchWarpProgress({ fromId: toId, toId, progress: 1, isTransitioning: false });
      finishTimerRef.current = window.setTimeout(() => {
        setRouteWarping(false);
        finishTimerRef.current = null;
      }, 90);
    };

    animationFrameRef.current = window.requestAnimationFrame(tick);
  }, []);

  // Track the current homepage environment. When returning from /projects,
  // the initial scene announces its environment and completes the route warp.
  useEffect(() => {
    const handleSceneActive = (event: Event) => {
      const detail = (event as CustomEvent<CosmicSceneActiveDetail>).detail;
      const environmentId = detail?.environmentId;
      if (!environmentId) return;

      currentEnvironmentRef.current = environmentId;

      const pendingFrom = pendingReturnFromRef.current;
      if (pendingFrom) {
        pendingReturnFromRef.current = null;
        startRouteWarp(pendingFrom, environmentId);
      }
    };

    window.addEventListener("cosmic-scene-active", handleSceneActive);
    return () => window.removeEventListener("cosmic-scene-active", handleSceneActive);
  }, [startRouteWarp]);

  // Only crossing between the homepage and the separate project routes needs
  // a route-level warp. Project listing <-> project detail stays conventional.
  useEffect(() => {
    const previousPath = previousPathRef.current;
    const wasProjectRoute = isProjectRoute(previousPath);
    const nowProjectRoute = isProjectRoute(pathname);

    if (wasProjectRoute !== nowProjectRoute) {
      const fromEnvironment = currentEnvironmentRef.current;
      if (nowProjectRoute) {
        startRouteWarp(fromEnvironment, "frontier");
      } else {
        // Wait for WarpSceneNavigator's initial scene event to know whether
        // the destination is Hero, Featured Projects, About, Resume, etc.
        if (!window.matchMedia("(max-width: 767px)").matches) {
          pendingReturnFromRef.current = fromEnvironment;
          setRouteWarping(true);
        }
      }
    }

    previousPathRef.current = pathname;
  }, [pathname, startRouteWarp]);

  useEffect(() => () => {
    if (animationFrameRef.current !== null) {
      window.cancelAnimationFrame(animationFrameRef.current);
    }
    if (finishTimerRef.current !== null) {
      window.clearTimeout(finishTimerRef.current);
    }
  }, []);

  return (
    <div
      className={`relative text-[var(--foreground)] ${
        isHomePage
          ? "h-[100dvh] overflow-hidden"
          : "min-h-screen overflow-x-hidden"
      }`}
    >
      <Background />
      {/* scene-layers: section titles are drawn here (above the page content, below the near stars) so they sit in the 3D scene */}
      <div id="scene-layers" className="relative z-10 h-full">
        <a
          href="#main-content"
          onClick={(event) => {
            event.preventDefault();
            document.getElementById("main-content")?.focus();
          }}
          className="sr-only left-4 top-4 z-[60] rounded bg-[var(--primary)] px-4 py-2 text-white focus:not-sr-only focus:fixed"
        >
          Skip to main content
        </a>

        <DepthLayer />
        <Navbar />
        <CosmicAudioController />

        <main
          id="main-content"
          className={[
            isHomePage
              ? "relative z-10 h-full min-h-0 overflow-hidden pt-16"
              : "relative z-10 min-h-screen pt-16",
            routeWarping ? "route-warp-arrival" : "",
          ].filter(Boolean).join(" ")}
          tabIndex={-1}
        >
          <Outlet />
        </main>

        {!isHomePage && <Footer />}
      </div>
    </div>
  );
}
