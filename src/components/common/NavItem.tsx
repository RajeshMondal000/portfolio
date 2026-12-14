import { Link } from "react-router-dom";
import type { Navigation } from "../../types/navigation";

interface NavItemProps {
  link: Navigation;
  active: boolean;
  docked: boolean;
  onSelect: () => void;
}

export default function NavItem({ link, active, docked, onSelect }: NavItemProps) {
  return (
    <Link
      to={{ pathname: link.path, hash: link.section }}
      onClick={onSelect}
      aria-current={active ? (link.section ? "location" : "page") : undefined}
      className={`nav-btn ${active && docked ? "nav-docked" : ""}`}
    >
      {link.name}
    </Link>
  );
}
