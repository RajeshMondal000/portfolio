import Container from "../../components/ui/Container";
import HeroLeft from "./HeroLeft";
import HeroRight from "./HeroRight";
import "./hero.css";

export default function Hero() {
  return (
    <section className="overflow-x-clip py-8 sm:py-12 lg:py-16">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-10">
          <HeroLeft />
          <HeroRight />
        </div>
      </Container>
    </section>
  );
}
