import Section from "../../components/layout/Section";
import HudFrame from "../../components/HudFrame";
import { Container } from "../../components/ui";
import { SECTION_IDS } from "../../constants/sections";
import Journey from "./Journey";

export default function AboutSection() {
  return (
    <Section id={SECTION_IDS.about} label="About me">
      <Container>
        <header className="mx-auto mb-10 max-w-3xl text-center">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <h2 className="text-4xl font-extrabold text-white uppercase drop-shadow-[0_0_22px_rgba(167,139,250,.7)]">
              About Me
            </h2>
            <span className="rounded border border-orange-300/50 bg-orange-300/10 px-2 py-0.5 font-mono text-[11px] text-orange-200">
              // EXPEDITION LOG: RAJESH MONDAL
            </span>
          </div>
          <HudFrame tone="violet" className="mt-4 p-5">
            <p className="leading-7 text-white">
              I'm Rajesh, a Computer Science undergraduate from Kolkata who likes turning AI ideas into things
              people can use. I work across computer vision, retrieval systems and full-stack development, and I
              explore 3D design when I step away from code.
            </p>
            <p className="mt-4 text-center font-mono text-[11px] text-orange-200">
              <span className="rounded border border-orange-300/30 bg-orange-300/5 px-2 py-1">
                [ SECTOR: KOLKATA, IN | STATUS: UNDERGRADUATE // CS ]
              </span>
            </p>
          </HudFrame>
        </header>
        <Journey />
      </Container>
    </Section>
  );
}
