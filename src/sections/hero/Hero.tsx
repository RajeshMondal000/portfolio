import Container from "../../components/ui/Container";
import HeroLeft from "./HeroLeft";
import HeroRight from "./HeroRight";

export default function Hero() {
  return (
    <section className="py-8 sm:py-12 lg:py-16">
      <Container>
        <div className="grid items-center justify-items-center gap-10 sm:gap-14 lg:grid-cols-2 lg:justify-items-stretch lg:gap-16">
          <HeroLeft />
          <HeroRight />
        </div>
      </Container>
    </section>
  );
}
