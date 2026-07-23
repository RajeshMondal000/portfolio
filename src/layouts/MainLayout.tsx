import { Outlet } from "react-router-dom";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import Container from "../components/ui/Container";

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

      <main className="min-h-[calc(100vh-128px)] py-8">
        <Container>
          {/* React Router renders the current page here */}
          <Outlet />
        </Container>
      </main>

      <Footer />
    </div>
  );
}