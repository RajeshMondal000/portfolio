import { Container, SectionHeader } from "../../components/ui";

const journey = [
  {
    year: "2023",
    title: "Started B.Tech",
    description:
      "Began my Computer Science & Engineering journey at RCC Institute of Information Technology.",
  },
  {
    year: "2024",
    title: "Explored AI",
    description:
      "Started building Computer Vision and Machine Learning projects.",
  },
  {
    year: "2025",
    title: "Hackathons & Open Source",
    description:
      "Participated in hackathons and developed production-ready AI applications.",
  },
  {
    year: "2026",
    title: "Portfolio & Deployment",
    description:
      "Focused on full-stack development, deployment, and building a professional portfolio.",
  },
];

export default function Journey() {
  return (
    <section>
      <Container>
        <SectionHeader
          badge="JOURNEY"
          title="My Journey"
          description="A brief timeline of my learning and development."
        />

        <div className="relative mx-auto max-w-3xl border-l-2 border-[var(--primary)] pl-8">
          {journey.map((item) => (
            <div
              key={item.year}
              className="relative mb-12"
            >
              <div className="absolute -left-[42px] h-6 w-6 rounded-full bg-[var(--primary)]"></div>

              <span className="text-sm font-semibold uppercase tracking-wider text-[var(--secondary)]">
                {item.year}
              </span>

              <h3 className="mt-2 text-2xl font-bold">
                {item.title}
              </h3>

              <p className="mt-3 leading-7 text-[var(--muted)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}