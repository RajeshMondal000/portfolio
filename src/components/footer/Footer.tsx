import Container from "../ui/Container";
import { profile } from "../../data/profile";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 mt-auto border-t border-cyan-300/20 bg-[#050b16]/70 py-2 backdrop-blur">
      <Container>
        <div className="flex flex-col items-center justify-between gap-1 text-xs text-slate-200 sm:flex-row">
          <p>
            <span className="font-semibold text-white">{profile.hero.name}</span> · {profile.hero.title}
          </p>
          <p>© {year} {profile.hero.name}. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
