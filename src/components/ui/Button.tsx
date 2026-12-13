import { Link } from "react-router-dom";
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;

  variant?: "primary" | "secondary";

  to?: string;

  href?: string;

  newTab?: boolean;

  /** File name to save as when the link should download. */
  download?: string;

  onClick?: () => void;

  type?: "button" | "submit";

  disabled?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  to,
  href,
  newTab = false,
  download,
  onClick,
  type = "button",
  disabled = false,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-6 py-3 font-medium transition-all duration-300";

  const variants = {
    primary:
      "bg-[var(--primary)] text-white hover:opacity-90",

    secondary:
      "border border-[var(--border)] hover:bg-white/5",
  };

  const className = `${base} ${variants[variant]} ${
    disabled ? "cursor-not-allowed opacity-60" : ""
  }`;

  if (href) {
    return (
      <a
        href={href}
        download={download}
        className={className}
        target={newTab ? "_blank" : undefined}
        rel={newTab ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  if (to) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={className}
    >
      {children}
    </button>
  );
}
