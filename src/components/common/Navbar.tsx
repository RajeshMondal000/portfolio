import { NavLink } from "react-router-dom";
import { useState } from "react";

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
 *
 * Notes:
 * - Navigation items are stored in data/navigation.ts.
 * - Personal information comes from data/profile.ts.
 * - This component only renders the UI.
 * ============================================================================
 */

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="relative border-b border-[var(--border)] bg-[var(--background)]">
      {/* Container keeps the navbar aligned with the rest of the website */}
      <Container>
        <nav
          className="flex h-16 items-center justify-between"
          aria-label="Main Navigation"
        >
          {/* Clicking the portfolio name always returns the user to the Home page */}
          <NavLink
            to="/"
            className="text-xl font-bold transition-colors duration-300 hover:text-[var(--secondary)]"
          >
            {profile.hero.name}
          </NavLink>

          {/* Generate one navigation link for each item in navigation.ts */}
          <button
            type="button"
            className="rounded p-2 text-[var(--foreground)] hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--secondary)] md:hidden"
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span className="sr-only">{isMenuOpen ? "Close" : "Open"} navigation menu</span>
            <span aria-hidden="true">{isMenuOpen ? "×" : "☰"}</span>
          </button>

          <ul
            id="primary-navigation"
            className={`${isMenuOpen ? "flex" : "hidden"} absolute left-0 right-0 top-16 flex-col gap-4 border-b border-[var(--border)] bg-[var(--background)] px-6 py-6 md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0`}
          >
            {navigation.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    isActive
                      ? "font-semibold text-[var(--secondary)]"
                      : "text-[var(--muted)] transition-colors duration-300 hover:text-[var(--secondary)]"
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
