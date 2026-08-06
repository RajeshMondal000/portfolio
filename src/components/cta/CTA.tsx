import Button from "../ui/Button";
import Container from "../ui/Container";
import BorderGlow from "../ui/BorderGlow";

export default function CTA() {
  return (
    <section className="py-24">
      <Container>
        <BorderGlow
          className="px-8 py-16 text-center transition-all duration-300 hover:-translate-y-2 [&::before]:hidden [&::after]:hidden"
          edgeSensitivity={30}
          glowColor="190 95 75"
          backgroundColor="transparent"
          borderRadius={24}
          glowRadius={12}
          glowIntensity={0.8}
          coneSpread={15}
          animated={true}
          fillOpacity={0}
          colors={[
            "#025a68",
            "#0d64f0",
            "#033c57",
          ]}
        >
          <h2 className="text-4xl font-bold text-white">
            Interested in Working Together?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-[var(--muted)]">
            I'm always excited to work on AI, Full Stack, and Computer Vision
            projects. Let's build something meaningful together.
          </p>

          <div className="mt-10">
            <Button to="/contact">
              Contact Me
            </Button>
          </div>
        </BorderGlow>
      </Container>
    </section>
  );
}