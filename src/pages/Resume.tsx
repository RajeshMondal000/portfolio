import {
  ResumeHero,
  ResumePreview,
  ResumeStats,
} from "../components/resume";

export default function Resume() {
  return (
    <div className="relative z-10 space-y-28 py-3">
      <ResumeHero />

      <ResumeStats />

      <ResumePreview />
    </div>
  );
}
