import { profile } from "../../data/profile";

export default function HeroRight() {
  return (
    <div className="flex w-full justify-center lg:justify-end">
      <div className="h-64 w-64 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] sm:h-80 sm:w-80 lg:h-96 lg:w-96">
        <img
          src={profile.assets.profileImage}
          alt={profile.hero.name}
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}
