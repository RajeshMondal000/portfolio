import { ArrowUpRight, Globe } from "lucide-react";

export default function LiveWebsiteBanner({ url }: { url: string }) {
  let hostname = url;

  try {
    hostname = new URL(url).hostname;
  } catch {
    // Keep the provided URL as the display fallback.
  }

  return (
    <section className="relative overflow-hidden rounded-2xl border border-cyan-400/30 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-indigo-500/10 p-5 sm:p-7">
      {/* Decorative background */}

      <div className="pointer-events-none absolute -top-16 -right-12 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        {/* Information */}

        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-cyan-400 uppercase">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            Live Project
          </div>

          <h2 className="text-xl font-bold sm:text-2xl">
            Try the project yourself
          </h2>

          <p className="text-sm text-[var(--muted)]">
            Explore the deployed application and experience its features.
          </p>

          <p className="text-xs text-cyan-400/80">{hostname}</p>
        </div>

        {/* Website CTA */}

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:shadow-blue-500/40"
        >
          <Globe size={18} aria-hidden="true" />
          Visit Live Website
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
