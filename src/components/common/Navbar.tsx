import { Link, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

import Container from "../ui/Container";
import NavItem from "./NavItem";
import ShipSelector from "./ShipSelector";
import "./navbar.css";
import { navigation } from "../../data/navigation";
import { SECTION_IDS } from "../../constants/sections";
import { profile } from "../../data/profile";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useScrollProgress } from "../../hooks/useScrollProgress";
import type { Navigation } from "../../types/navigation";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const scrollProgress = useScrollProgress();
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";
  const isProjectPage = pathname.startsWith("/projects");
  const activeSection = useActiveSection(isHomePage);

  const [pending, setPending] = useState<string | null>(null);
  const [shipX, setShipX] = useState<number | null>(null);
  const [docked, setDocked] = useState(true);
  const listRef = useRef<HTMLUListElement>(null);
  const timer = useRef<number | undefined>(undefined);

  const select = (name: string) => {
    setIsMenuOpen(false);
    setPending(name);
    if (name === "Home") window.dispatchEvent(new Event("replay-name"));
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPending(null), 1700);
  };

  const matches = ({ path, section, name }: Navigation) => {
    if (isProjectPage) return name === "Projects";
    if (isHomePage) return path === "/" && (section ?? null) === activeSection;
    return path !== "/" && pathname.startsWith(path);
  };

  // Skills intentionally has no navbar item. Its sentinel active ID matches
  // no navigation link, so the ship is hidden rather than pointing at Home.
  const isSkillsScene = isHomePage && activeSection === SECTION_IDS.skills;
  const selected = isSkillsScene ? undefined : pending ?? navigation.find(matches)?.name;
  const isActive = (link: Navigation) => link.name === selected;

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const activeElement = list.querySelector("[aria-current]");
      if (!activeElement) {
        setShipX(null);
        return;
      }
      const { left, width } = activeElement.getBoundingClientRect();
      if (width) setShipX(left + width / 2);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    observer.observe(document.documentElement);
    return () => observer.disconnect();
  }, [selected, isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const backgroundOpacity = 0.5 + scrollProgress * 0.4;
  const blur = 0.24 + scrollProgress * 24;
  const shadowOpacity = scrollProgress * 0.25;

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-colors duration-150"
      style={{
        backgroundColor: `rgba(2,6,23,${backgroundOpacity})`,
        backdropFilter: `blur(${blur}px)`,
        WebkitBackdropFilter: `blur(${blur}px)`,
        boxShadow: `0 8px 32px rgba(0,0,0,${shadowOpacity})`,
        borderBottom: `1px solid rgba(255,255,255,${scrollProgress * 0.08})`,
      }}
    >
      <Container>
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
        <nav className="flex h-14 items-center justify-between" aria-label="Main Navigation">
          <Link to="/" onClick={() => select("Home")} className="nav-logo text-xl font-bold text-cyan-300 transition-colors duration-300">
            {profile.hero.name}
          </Link>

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
            ref={listRef}
            id="primary-navigation"
            className={`${isMenuOpen ? "flex" : "hidden"} absolute left-0 right-0 top-14 flex-col gap-1 border-b border-[var(--border)] bg-[var(--background)] px-4 py-3 md:static md:flex md:h-full md:flex-row md:items-center md:gap-3 md:border-0 md:bg-transparent md:p-0`}
          >
            {navigation.map((link) => (
              <li key={link.name} className="flex items-center">
                <NavItem link={link} active={isActive(link)} docked={docked} onSelect={() => select(link.name)} />
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      {shipX !== null && <ShipSelector x={shipX} onDock={setDocked} />}
    </header>
  );
}
