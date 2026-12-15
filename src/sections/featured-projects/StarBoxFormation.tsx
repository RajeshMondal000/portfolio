import { useMemo } from "react";

import "./star-box-formation.css";

type ScanPhase = "scanning" | "projecting" | "ready";

/** Final box positions (percent of the projection zone). They match the panel's 92% x 88% footprint. */
const BOX_POINTS: ReadonlyArray<readonly [number, number]> = [
    [2, 2], [50, 2], [98, 2], [98, 50], [98, 98], [50, 98], [2, 98], [2, 50],
];

/** Web lines drawn first, so every star visibly links to the others. */
const WEB_LINES: ReadonlyArray<readonly [number, number]> = [
    [0, 4], [2, 6], [1, 5], [3, 7], [0, 3], [2, 5], [4, 7], [6, 1],
];

/** Small deterministic random so each scan gets a different but stable scatter. */
function seeded(seed: number) {
    let s = seed * 9301 + 49297;
    return () => {
        s = (s * 9301 + 49297) % 233280;
        return s / 233280;
    };
}

interface StarBoxFormationProps {
    phase: ScanPhase;
    runKey: number;
}

export default function StarBoxFormation({ phase, runKey }: StarBoxFormationProps) {
    const stars = useMemo(() => {
        const rand = seeded(runKey + 3);
        return BOX_POINTS.map(([ex, ey], i) => ({
            ex,
            ey,
            sx: 8 + rand() * 84,
            sy: 8 + rand() * 84,
            delay: i * 40,
        }));
    }, [runKey]);

    if (phase === "ready") return null;

    const perimeter = BOX_POINTS.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`).join(" ") + " Z";

    return (
        <div
            key={runKey}
            className={`star-box star-box--${phase}`}
            aria-hidden="true"
        >
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                {WEB_LINES.map(([a, b], i) => (
                    <line
                        key={`${a}-${b}`}
                        className="star-box-web"
                        pathLength={1}
                        x1={BOX_POINTS[a][0]}
                        y1={BOX_POINTS[a][1]}
                        x2={BOX_POINTS[b][0]}
                        y2={BOX_POINTS[b][1]}
                        style={{ animationDelay: `${450 + i * 70}ms` }}
                    />
                ))}
                <path className="star-box-outline" pathLength={1} d={perimeter} />
            </svg>

            {stars.map((star, i) => (
                <span
                    key={i}
                    className="star-box-star"
                    style={
                        {
                            "--sx": `${star.sx}%`,
                            "--sy": `${star.sy}%`,
                            "--ex": `${star.ex}%`,
                            "--ey": `${star.ey}%`,
                            "--d": `${star.delay}ms`,
                        } as React.CSSProperties
                    }
                />
            ))}
        </div>
    );
}