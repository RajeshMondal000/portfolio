import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";

import Container from "../ui/Container";
import { navigation } from "../../data/navigation";
import { profile } from "../../data/profile";

/**
 * ============================================================================
 * Component: Navbar
 * ----------------------------------------------------------------------------
 * Purpose:
 * Displays the main navigation for the portfolio.
 *
 * Responsibilities:
 * - Show the portfolio owner's name/logo.
 * - Generate navigation links from the navigation data.
 * - Highlight the currently active page.
 * - Track scroll position to update header appearance dynamically.
 * ============================================================================
 */

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  /**
   * Tracks whether the page has been scrolled.
   * Used to change the navbar appearance.
   */
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Amount of scrolling needed to reach
      // the maximum navbar effect.
      const maxScroll = 200;

      const raw = Math.min(
        window.scrollY / maxScroll,
        1
      );

      /**
       * Ease-out curve.
       */
      const progress =
        1 - Math.pow(1 - raw, 3);

      setScrollProgress(progress);

      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  /**
   * Navbar opacity.
   *
   * Starts at 0.
   * Ends at 0.35.
   */
  const backgroundOpacity =
    0.5+ scrollProgress * 0.40;

  /**
   * Blur.
   *
   * Starts at 0px.
   * Ends at 14px.
   */
  const blur =
    0.24+ scrollProgress * 24;

  /**
   * Shadow.
   *
   * Starts invisible.
   * Ends at 25%.
   */
  const shadowOpacity =
    scrollProgress * 0.25;

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-colors duration-150"
      style={{
        backgroundColor: `rgba(2,6,23,${backgroundOpacity})`,
        backdropFilter: `blur(${blur}px)`,
        WebkitBackdropFilter: `blur(${blur}px)`,

        boxShadow: `0 8px 32px rgba(0,0,0,${shadowOpacity})`,

        borderBottom: `1px solid rgba(255,255,255,${scrollProgress * 0.08
          })`,
      }}
    >
      {/* Container keeps the navbar aligned with the rest of the website */}
      <Container>
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
        <nav
          className="flex h-14 items-center justify-between"
          aria-label="Main Navigation"
        >
          {/* Clicking the portfolio name always returns the user to the Home page */}
          <NavLink
            to="/"
            className="text-xl font-bold transition-colors duration-300 text-cyan-300"
          >
            {profile.hero.name}
          </NavLink>

          {/* Toggle button for mobile navigation */}
          <button
            type="button"
            className="rounded p-2 text-[var(--foreground)] hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--secondary)] md:hidden"
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span className="sr-only">
              {isMenuOpen ? "Close" : "Open"} navigation menu
            </span>
            <span aria-hidden="true">{isMenuOpen ? "×" : "☰"}</span>
          </button>

          {/* Navigation Links */}
          <ul
            id="primary-navigation"
            className={`${isMenuOpen ? "flex" : "hidden"
              } absolute left-0 right-0 top-16 flex-col gap-4 border-b border-[var(--border)] bg-[var(--background)] px-6 py-6 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0`}
          >
            {navigation.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    isActive
                      ? "font-semibold text-[var(--secondary)]"
                      : "text-[var(--muted)] transition-colors duration-300 hover:text-cyan-300 drop-shadow-[0_0_10px_rgba(34,211,238,.6)]"
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}