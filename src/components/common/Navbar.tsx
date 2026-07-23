import { NavLink } from "react-router-dom";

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
  return (
    <header className="border-b border-[var(--border)] bg-[var(--background)]">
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
          <ul className="flex items-center gap-6">
            {navigation.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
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