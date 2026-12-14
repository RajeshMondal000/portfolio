import { profile } from "../../data/profile";

export default function HeroRight() {
  return (
    <div className="flex w-full justify-center lg:justify-end">
      <div className="hud-frame">
        <div className="hud-frame-inner">
          <div className="hud-dial" aria-hidden="true" />
          <img src={profile.assets.profileImage} alt={profile.hero.name} />
        </div>
      </div>
    </div>
  );
}
