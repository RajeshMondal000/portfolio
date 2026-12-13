import type { ReactNode } from "react";
import { ExternalLink } from "lucide-react";

export default function ResourceLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="resource-link-glow group relative inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-slate-950/70 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-400/10 hover:text-cyan-200"
    >
      {children}

      <ExternalLink size={15} aria-hidden="true" />
    </a>
  );
}
