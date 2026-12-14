import Container from "../../components/ui/Container";
import HeroContent from "./HeroLeft";
import "./hero.css";

export default function Hero() {
  return (
    <section className="overflow-x-clip py-8 sm:py-12">
      <Container>
        <HeroContent />
      </Container>
    </section>
  );
}
