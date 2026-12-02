
import Button from "../ui/Button";
import Container from "../ui/Container";
import BorderGlow from "../ui/BorderGlow";

export default function CTA() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <BorderGlow
          className="px-5 py-10 text-center sm:px-8 sm:py-16 [&::before]:hidden [&::after]:hidden"
          edgeSensitivity={30}
          glowColor="190 95 75"
          backgroundColor="transparent"
          borderRadius={24}
          glowRadius={12}
          glowIntensity={0.8}
          coneSpread={15}
          animated={true}
          fillOpacity={0}
          colors={["#025a68", "#0d64f0", "#033c57"]}
        >
          <h2 className="text-2xl font-bold text-white sm:text-4xl">
            Interested in Working Together?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:mt-6 sm:text-base sm:leading-8">
            I'm always excited to work on AI, Full Stack, and Computer Vision
            projects. Let's build something meaningful together.
          </p>

          <div className="mt-7 sm:mt-10">
            <Button to="/contact">
              Contact Me
            </Button>
          </div>
        </BorderGlow>
      </Container>
    </section>
  );
}
