import { Link, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

import Container from "../ui/Container";
import NavItem from "./NavItem";
import SectionTitle from "./SectionTitle";
import ShipSelector from "./ShipSelector";
import "./navbar.css";
import { navigation } from "../../data/navigation";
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

  const selected = pending ?? navigation.find(matches)?.name;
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
        backdropFilter: scrollProgress > 0.005 ? `blur(${blur}px)` : "none",
        WebkitBackdropFilter: scrollProgress > 0.005 ? `blur(${blur}px)` : "none",
        boxShadow: `0 8px 32px rgba(0,0,0,${shadowOpacity})`,
        borderBottom: `1px solid rgba(255,255,255,${scrollProgress * 0.08})`,
      }}
    >
      <Container>
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
        <nav className="nav-bar relative flex h-14 items-center justify-between" aria-label="Main Navigation">
          <Link to="/" onClick={() => select("Home")} className={`nav-logo text-xl font-bold text-cyan-300 ${isMenuOpen ? "nav-logo--away" : ""}`}>
            {profile.hero.name}
          </Link>

          <button
            type="button"
            className={`nav-toggle ${isMenuOpen ? "is-open" : ""} rounded p-2 text-[var(--foreground)] hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--secondary)] md:hidden`}
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span className="sr-only">{isMenuOpen ? "Close" : "Open"} navigation menu</span>
            <svg className="nm-icon" viewBox="0 0 48 40" aria-hidden="true">
              <defs>
                <linearGradient id="nm-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#7fd8ff" stopOpacity=".75" />
                  <stop offset="1" stopColor="#2a8fc0" stopOpacity=".45" />
                </linearGradient>
              </defs>
              <g className="nm-bar nm-bar--top">
                <path d="M20 4H44L37 11H13Z" fill="url(#nm-fill)" stroke="#8be3ff" strokeWidth="1" strokeLinejoin="round" />
                <path d="M21 7.5H32M34.5 7.5H38" stroke="#e6faff" strokeWidth="1.2" opacity=".8" />
              </g>
              <g className="nm-bar nm-bar--mid">
                <path d="M3 20L7.5 15.5H29.6L34.1 20L29.6 24.5H7.5Z" fill="url(#nm-fill)" stroke="#8be3ff" strokeWidth="1" strokeLinejoin="round" />
                <path d="M8 20H21M24 20H27" stroke="#e6faff" strokeWidth="1.2" opacity=".8" />
              </g>
              <g className="nm-bar nm-bar--bot">
                <path d="M20 36H44L37 29H13Z" fill="url(#nm-fill)" stroke="#8be3ff" strokeWidth="1" strokeLinejoin="round" />
                <path d="M21 32.5H32M34.5 32.5H38" stroke="#e6faff" strokeWidth="1.2" opacity=".8" />
              </g>
            </svg>
          </button>

          <ul
            ref={listRef}
            id="primary-navigation"
            className={`nav-menu ${isMenuOpen ? "is-open" : ""} md:static md:flex md:h-full md:flex-row md:items-center md:gap-3`}
          >
            {navigation.map((link, index) => (
              <li key={link.name} className="flex items-center" style={{ "--i": index } as React.CSSProperties}>
                <NavItem link={link} active={isActive(link)} docked={docked} onSelect={() => select(link.name)} />
              </li>
            ))}
          </ul>
        </nav>
        {isHomePage && selected && selected !== "Home" && (
          <div className="relative">
            <SectionTitle key={selected} text={selected} />
          </div>
        )}
      </Container>
      {shipX !== null && <ShipSelector x={shipX} onDock={setDocked} />}
    </header>
  );
}
