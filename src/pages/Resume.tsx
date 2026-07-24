import {
  ResumeHero,
  ResumePreview,
  ResumeStats,
} from "../components/resume";

export default function Resume() {
  return (
    <div className="space-y-28 py-20">
      <ResumeHero />

      <ResumeStats />

      <ResumePreview />
    </div>
  );
}
