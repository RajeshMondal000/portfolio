import { Outlet } from "react-router-dom";

import Background from "../components/background/Background";
import Navbar from "../components/common/Navbar";
import Footer from "../components/footer/Footer";

/**
 * MainLayout wraps every page.
 *
 * Navbar
 * ↓
 * Page Content (Outlet)
 * ↓
 * Footer
 */

export default function MainLayout() {
  return (
    <div className="relative min-h-screen overflow-x-hidden text-[var(--foreground)]">
      <Background />
      <div className="relative z-10">
        {/* Sticky Navbar */}
        <Navbar />

        {/* Main Content */}
        <div className="relative z-10">
          <a
            href="#main-content"
            className="sr-only absolute left-4 top-4 z-10 rounded bg-[var(--primary)] px-4 py-2 text-white focus:not-sr-only"
          >
            Skip to main content
          </a>

          <main
            id="main-content"
            className="min-h-screen pt-16"
            tabIndex={-1}
          >
            <Outlet />
          </main>

          <Footer />
        </div>
      </div>
    </div>

      );
}