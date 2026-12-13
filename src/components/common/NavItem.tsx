import { Link } from "react-router-dom";
import type { Navigation } from "../../types/navigation";

interface NavItemProps {
  link: Navigation;
  active: boolean;
  onSelect: () => void;
}

export default function NavItem({ link, active, onSelect }: NavItemProps) {
  const highlight = active ? "opacity-100" : "opacity-0 group-hover:opacity-70";

  return (
    <Link
      to={{ pathname: link.path, hash: link.section }}
      onClick={onSelect}
      aria-current={active ? (link.section ? "location" : "page") : undefined}
      className={`group relative flex h-full w-full items-center justify-center px-5 py-2.5 text-sm transition-all duration-300 md:py-0 ${
        active
          ? "font-semibold text-[var(--secondary)]"
          : "text-[var(--muted)] drop-shadow-[0_0_10px_rgba(34,211,238,.45)] hover:text-cyan-300"
      }`}
    >
      <span>{link.name}</span>
      {/* Bright center glow fading out on both ends */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-1 bottom-1 h-0.5 bg-gradient-to-r from-transparent via-cyan-300 to-transparent transition-opacity duration-300 ${highlight}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-2 top-1/2 h-7 -translate-y-1/2 rounded-md bg-gradient-to-r from-transparent via-cyan-400/15 to-transparent transition-opacity duration-300 ${highlight}`}
      />
    </Link>
  );
}
