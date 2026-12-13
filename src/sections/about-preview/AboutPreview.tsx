import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Container } from "../../components/ui";
import { SECTION_IDS } from "../../constants/sections";

const focusAreas = [
  {
    number: "01",
    title: "Applied AI",
    description:
      "Computer vision, deep learning, and machine learning applications that solve practical problems.",
  },
  {
    number: "02",
    title: "Generative AI",
    description:
      "LLM-powered applications, RAG pipelines, embeddings, and intelligent document processing.",
  },
  {
    number: "03",
    title: "Product Engineering",
    description:
      "Building complete applications through APIs, databases, frontend-backend integration, and cloud deployment.",
  },
];

export default function AboutPreview() {
  return (
    <section className="relative py-12 sm:py-20">
      <Container>
        <div className="grid w-full grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          {/* Introduction */}
          <div className="flex min-w-0 flex-col items-start justify-center">
            <p className="text-sm font-semibold tracking-[0.2em] text-[var(--secondary)] uppercase">
              Beyond the Code
            </p>

            <h2 className="mt-4 max-w-xl text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Turning complex ideas into{" "}
              <span className="text-[var(--secondary)]">
                intelligent products.
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted)] sm:mt-6 sm:text-base sm:leading-8">
              I'm interested in the complete engineering process — understanding
              a problem, exploring possible solutions, building intelligent
              systems, and turning them into usable applications.
            </p>

            <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--muted)] sm:mt-4 sm:text-base sm:leading-8">
              My work sits at the intersection of Artificial Intelligence,
              Generative AI, and software engineering.
            </p>

            <Link
              to={{ pathname: "/", hash: SECTION_IDS.about }}
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--secondary)] transition-colors hover:text-white"
            >
              More About Me
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          {/* Focus Areas */}
          <div className="flex min-w-0 flex-col justify-center">
            <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">
              What I Focus On
            </p>

            <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {focusAreas.map((area) => (
                <div
                  key={area.number}
                  className="grid grid-cols-[42px_1fr] gap-4 py-4 sm:grid-cols-[52px_1fr] sm:gap-5 sm:py-6"
                >
                  <span className="pt-1 text-sm font-medium text-[var(--secondary)] tabular-nums">
                    {area.number}
                  </span>

                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-[var(--foreground)]">
                      {area.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                      {area.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
