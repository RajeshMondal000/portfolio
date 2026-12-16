/** Ringed gas-giant backdrop for the About preview (pure SVG, no image weight). */
export default function PlanetBackdrop({ className = "" }: { className?: string }) {
  const rings = [
    { rx: 292, w: 9, o: 0.55 },
    { rx: 266, w: 3, o: 0.7 },
    { rx: 244, w: 13, o: 0.45 },
    { rx: 218, w: 3, o: 0.6 },
  ];
  return (
    <svg
      className={className}
      viewBox="0 0 700 460"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <radialGradient id="ap-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#3fc8ea" stopOpacity="0.3" />
          <stop offset="0.55" stopColor="#2a7fc0" stopOpacity="0.12" />
          <stop offset="1" stopColor="#2a7fc0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ap-bands" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c4ecf4" />
          <stop offset="0.12" stopColor="#7fc3d6" />
          <stop offset="0.22" stopColor="#4d8fb0" />
          <stop offset="0.3" stopColor="#a5d6e2" />
          <stop offset="0.42" stopColor="#3f7fa6" />
          <stop offset="0.52" stopColor="#8cc4d6" />
          <stop offset="0.6" stopColor="#2f6a92" />
          <stop offset="0.72" stopColor="#5b9bbd" />
          <stop offset="0.84" stopColor="#2a5f87" />
          <stop offset="1" stopColor="#17405f" />
        </linearGradient>
        <radialGradient id="ap-shade" cx="0.34" cy="0.3" r="0.88">
          <stop offset="0" stopColor="#020c1e" stopOpacity="0" />
          <stop offset="0.55" stopColor="#020c1e" stopOpacity="0.18" />
          <stop offset="1" stopColor="#02081a" stopOpacity="0.9" />
        </radialGradient>
        <linearGradient id="ap-ring" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8fdcf0" stopOpacity="0" />
          <stop offset="0.18" stopColor="#8fdcf0" stopOpacity="0.8" />
          <stop offset="0.5" stopColor="#d6f6ff" stopOpacity="0.95" />
          <stop offset="0.82" stopColor="#8fdcf0" stopOpacity="0.8" />
          <stop offset="1" stopColor="#8fdcf0" stopOpacity="0" />
        </linearGradient>
        <clipPath id="ap-front" clipPathUnits="userSpaceOnUse">
          <rect x="0" y="230" width="700" height="230" />
        </clipPath>
        <clipPath id="ap-disc">
          <circle cx="350" cy="230" r="128" />
        </clipPath>
      </defs>

      <ellipse cx="350" cy="230" rx="340" ry="225" fill="url(#ap-halo)" />

      {/* back of the rings */}
      <g transform="rotate(-16 350 230)" fill="none">
        {rings.map((r) => (
          <ellipse key={r.rx} cx="350" cy="230" rx={r.rx} ry={r.rx * 0.2} stroke="url(#ap-ring)" strokeWidth={r.w} opacity={r.o} />
        ))}
      </g>

      {/* planet */}
      <g clipPath="url(#ap-disc)">
        <rect x="222" y="102" width="256" height="256" fill="url(#ap-bands)" />
        <rect x="222" y="102" width="256" height="256" fill="url(#ap-shade)" />
      </g>

      {/* front half of the rings, in front of the planet */}
      <g transform="rotate(-16 350 230)" fill="none">
        <g clipPath="url(#ap-front)">
          {rings.map((r) => (
            <ellipse key={r.rx} cx="350" cy="230" rx={r.rx} ry={r.rx * 0.2} stroke="url(#ap-ring)" strokeWidth={r.w} opacity={r.o} />
          ))}
        </g>
      </g>

      {/* faint HUD orbit lines */}
      <g transform="rotate(-16 350 230)" fill="none" stroke="#67e8f9" strokeLinecap="round">
        <ellipse className="ap-orbit" cx="350" cy="230" rx="326" ry="112" strokeOpacity="0.38" strokeWidth="1.2" strokeDasharray="2 10" />
        <ellipse cx="350" cy="230" rx="170" ry="170" strokeOpacity="0.18" strokeWidth="1" />
      </g>
    </svg>
  );
}
