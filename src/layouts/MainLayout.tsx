import { Outlet } from "react-router-dom";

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
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Navbar />

      <a
        href="#main-content"
        className="sr-only absolute left-4 top-4 z-50 rounded bg-[var(--primary)] px-4 py-2 text-white focus:not-sr-only"
      >
        Skip to main content
      </a>

      <main id="main-content" className="min-h-[calc(100vh-128px)] py-8" tabIndex={-1}>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
