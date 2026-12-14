import { Outlet, useLocation } from "react-router-dom";

import Background from "../components/background/Background";
import Navbar from "../components/common/Navbar";
import Footer from "../components/footer/Footer";

/**
 * The home route is a fixed viewport controlled by WarpSceneNavigator.
 * Other routes (project listings/details) retain their regular document flow.
 */
export default function MainLayout() {
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";

  return (
    <div
      className={`relative text-[var(--foreground)] ${
        isHomePage
          ? "h-[100dvh] overflow-hidden"
          : "min-h-screen overflow-x-hidden"
      }`}
    >
      <Background />
      <div className="relative z-10 h-full">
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

        <Navbar />

        <main
          id="main-content"
          className={
            isHomePage
              ? "relative h-full min-h-0 overflow-hidden pt-16"
              : "min-h-screen pt-16"
          }
          tabIndex={-1}
        >
          <Outlet />
        </main>

        {!isHomePage && <Footer />}
      </div>
    </div>
  );
}
