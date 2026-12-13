import Container from "../ui/Container";
import { profile } from "../../data/profile";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] pt-8 pb-24">
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div>
            <h3 className="font-semibold">{profile.hero.name}</h3>
            <p className="text-sm text-[var(--muted)]">{profile.hero.title}</p>
          </div>
          <p className="text-sm text-[var(--muted)]">
            © {year} {profile.hero.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
