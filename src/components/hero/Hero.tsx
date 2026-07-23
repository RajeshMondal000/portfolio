import Container from "../ui/Container";

import HeroLeft from "./HeroLeft";
import HeroRight from "./HeroRight";

export default function Hero() {
  return (
    <section className="py-20">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">

          <HeroLeft />

          <HeroRight />

        </div>
      </Container>
    </section>
  );
}