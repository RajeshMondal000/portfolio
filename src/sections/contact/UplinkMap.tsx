import { contact } from "../../data/contact";
import { MAP_W, MAP_X, WORLD_PATH, project } from "./worldPath";
import { maskEmail } from "./email";
import { useVisitorLocation } from "./useVisitorLocation";

/** Rajesh's position (Kolkata). Change these to move the orange marker. */
const ME = { lat: 22.57, lon: 88.36, label: "RAJESH // KOLKATA, INDIA", coords: "[ 22.57° N, 88.36° E ]" };

const SANS = { fontFamily: '"Oxanium", "IBM Plex Mono", sans-serif' } as const;
const MONO = { fontFamily: '"IBM Plex Mono", ui-monospace, monospace' } as const;
const EDGE = "#8fd3f4";
const email = contact.info.find((i) => i.title === "Email")?.value ?? "";

function distanceKm(aLat: number, aLon: number, bLat: number, bLon: number) {
  const rad = Math.PI / 180;
  const dLat = (bLat - aLat) * rad;
  const dLon = (bLon - aLon) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(aLat * rad) * Math.cos(bLat * rad) * Math.sin(dLon / 2) ** 2;
  return Math.round(12742 * Math.asin(Math.sqrt(h)));
}

function Marker({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r="26" fill={color} opacity=".14" />
      <circle cx={x} cy={y} r="17" fill="none" stroke={color} strokeWidth="2.5" opacity=".75" />
      <circle cx={x} cy={y} r="8" fill="#fff" />
      <circle cx={x} cy={y} r="9" fill="none" stroke={color} strokeWidth="3" className="uplink-pulse" />
    </g>
  );
}

function Dish() {
  return (
    <g transform="translate(1350 322) scale(.46)" fill="none" stroke="#bfeaff" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="0" cy="40" rx="250" ry="62" strokeOpacity=".35" strokeWidth="5" />
      <ellipse cx="0" cy="40" rx="190" ry="44" strokeOpacity=".5" strokeWidth="5" />
      <path d="M-60 36 L-30 -120 H50 L80 36" fill="#10304e" fillOpacity=".85" strokeWidth="6" strokeOpacity=".8" />
      <circle cx="10" cy="-120" r="42" fill="#10304e" strokeWidth="6" strokeOpacity=".8" />
      <g transform="rotate(-38 10 -150)">
        <ellipse cx="10" cy="-190" rx="190" ry="150" fill="#12395c" fillOpacity=".9" strokeWidth="7" strokeOpacity=".9" />
        <ellipse cx="10" cy="-190" rx="140" ry="108" strokeWidth="5" strokeOpacity=".5" />
        <ellipse cx="10" cy="-190" rx="86" ry="66" strokeWidth="5" strokeOpacity=".4" />
        <ellipse cx="10" cy="-190" rx="30" ry="24" fill="#bfeaff" fillOpacity=".5" strokeWidth="5" />
        <path d="M10 -190 L190 -300 M10 -190 L-40 -330 M10 -190 L-110 -330" strokeWidth="6" strokeOpacity=".75" />
      </g>
      <path d="M190 -480 a180 150 -38 0 1 130 120 M240 -560 a280 220 -38 0 1 200 190 M290 -640 a380 290 -38 0 1 270 260" strokeWidth="5" strokeOpacity=".55" />
    </g>
  );
}

const SCREEN = "M46 246 L72 222 H1184 L1220 256 V312 L1262 356 H1546 L1574 384 V750 L1546 778 H74 L46 750 Z";
/** Dark outline behind text so labels stay readable on top of the land. */
const HALO = { stroke: "#06182b", strokeWidth: 6, paintOrder: "stroke" } as const;

/** Multi-layer sci-fi plate: bevels, hatch strips, light bars, brackets, rivets, vents. */
function Plate() {
  const rivets: [number, number][] = [[44, 212], [1198, 212], [1578, 392], [1578, 770], [44, 772], [640, 790], [1000, 790], [1280, 350]];
  return (
    <g>
      <path d="M24 236 L60 200 H1200 L1240 240 V298 L1280 338 H1560 L1596 374 V762 L1558 800 H62 L24 762 Z" fill="url(#um-metal)" stroke="#a9defa" strokeOpacity=".9" strokeWidth="3" strokeLinejoin="round" />
      <path d="M33 240 L65 208 H1196 L1232 244 V302 L1274 346 H1556 L1588 378 V758 L1554 792 H66 L33 758 Z" fill="none" stroke="#e3f6ff" strokeOpacity=".4" strokeWidth="2" strokeLinejoin="round" />
      <path d="M40 244 L68 215 H1190 L1226 250 V306 L1268 351 H1551 L1581 381 V754 L1550 785 H70 L40 754 Z" fill="none" stroke="#0a2038" strokeOpacity=".7" strokeWidth="3" strokeLinejoin="round" />

      {/* hatch strips */}
      <g fill="url(#um-hatch)" opacity=".85">
        <rect x="130" y="203" width="210" height="9" /><rect x="860" y="203" width="150" height="9" />
        <rect x="150" y="788" width="260" height="8" /><rect x="1100" y="788" width="260" height="8" />
        <rect x="1320" y="341" width="190" height="8" />
      </g>
      {/* light bars */}
      <path d="M520 205H760" stroke="#22d3ee" strokeWidth="5" />
      <path d="M780 205H850M1040 205H1110" stroke="#fb923c" strokeWidth="5" />
      <path d="M520 795H800M850 795H930" stroke="#22d3ee" strokeWidth="5" />
      <path d="M1010 795H1090" stroke="#a78bfa" strokeWidth="5" />
      {/* side vents + circuit traces */}
      <g stroke="#0a2038" strokeOpacity=".8" strokeWidth="4" strokeLinecap="round">
        <path d="M30 420v70M38 420v70M30 540v70M38 540v70M1586 450v70M1578 450v70M1586 580v70M1578 580v70" />
      </g>
      <g fill="none" stroke="#9ad8f2" strokeOpacity=".55" strokeWidth="2">
        <path d="M36 300V380L52 396M1580 420V470L1568 484" />
        <path d="M300 214H420L432 226H470M1050 784H1140L1152 772H1210" />
      </g>
      <g fill="#cfeeff" opacity=".85">{rivets.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" />)}</g>
      <g fill="#9ad8f2" opacity=".7"><circle cx="36" cy="300" r="3" /><circle cx="1580" cy="420" r="3" /></g>
    </g>
  );
}

export default function UplinkMap() {
  const visitor = useVisitorLocation();
  const me = project(ME.lat, ME.lon);
  const you = visitor ? project(visitor.lat, visitor.lon) : null;
  const km = visitor ? distanceKm(visitor.lat, visitor.lon, ME.lat, ME.lon) : null;
  const gap = you ? Math.hypot(you.x - me.x, you.y - me.y) : 0;
  const near = you !== null && gap < 170;
  // Under 50 km the two pins sit on top of each other: push the YOU label 80px (about 180 map units) right with a leader line.
  const veryNear = km !== null && km < 50;

  let route: string | null = null;
  if (you && gap > 40) {
    const mx = (you.x + me.x) / 2;
    const my = (you.y + me.y) / 2;
    const arc = Math.min(150, gap * 0.38 + 24);
    route = `M${you.x.toFixed(0)} ${you.y.toFixed(0)} Q${mx.toFixed(0)} ${(my - arc).toFixed(0)} ${me.x.toFixed(0)} ${me.y.toFixed(0)}`;
  }

  // Rajesh's label sits left of his pin (the right side is the readout column).
  // The YOU label goes right/below when both pins are close, otherwise to the side with more room.
  const youLeft = you ? (near ? false : you.x > MAP_X + MAP_W * 0.5) : false;

  return (
    <svg className="uplink-map" viewBox="0 110 1600 700" role="img" aria-label="World map showing your approximate location and Rajesh's location in Kolkata, India">
      <defs>
        <linearGradient id="um-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6aa0c4" />
          <stop offset=".5" stopColor="#2b5173" />
          <stop offset="1" stopColor="#4a7da2" />
        </linearGradient>
        <linearGradient id="um-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c2340" />
          <stop offset="1" stopColor="#07162a" />
        </linearGradient>
        <linearGradient id="um-land" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fbfe6" stopOpacity=".62" />
          <stop offset="1" stopColor="#2f6a98" stopOpacity=".42" />
        </linearGradient>
        <pattern id="um-hatch" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="5" height="12" fill="#d8f2ff" />
        </pattern>
        <marker id="um-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10Z" fill="#e8f8ff" />
        </marker>
        <clipPath id="um-clip"><rect x="48" y="270" width="1190" height="480" /></clipPath>
      </defs>

      <Dish />
      <Plate />

      {/* screen */}
      <path d={SCREEN} fill="url(#um-panel)" stroke="#67e8f9" strokeOpacity=".6" strokeWidth="2" strokeLinejoin="round" />
      <path d="M62 234 H1176" stroke="#67e8f9" strokeOpacity=".3" strokeWidth="2" strokeDasharray="2 10" />

      {/* header */}
      <text x="72" y="256" fill="#e6f7ff" fontSize="28" fontWeight="700" letterSpacing=".6" style={SANS}>UPLINK MAP // TRANSMISSION ROUTING</text>
      <rect x="1000" y="232" width="50" height="26" rx="4" fill="none" stroke="#67e8f9" strokeOpacity=".55" strokeWidth="2" />
      <rect x="1060" y="232" width="56" height="26" rx="4" fill="none" stroke="#67e8f9" strokeOpacity=".55" strokeWidth="2" />
      <path d="M46 266 H1220" stroke="#67e8f9" strokeOpacity=".4" strokeWidth="2" />

      {/* map (no grid lines, so nothing cuts across the continents) */}
      <g clipPath="url(#um-clip)">
        <path d={WORLD_PATH} fill="url(#um-land)" stroke={EDGE} strokeOpacity=".7" strokeWidth="1.4" strokeLinejoin="round" />
      </g>

      {/* signal route */}
      {route && (
        <>
          <path id="um-route" d={route} fill="none" stroke="#f1fbff" strokeWidth="5" strokeDasharray="14 10" strokeLinecap="round" className="uplink-route" markerEnd="url(#um-arrow)" />
          <text fill="#f1fbff" fontSize="22" fontWeight="700" letterSpacing="1.5" style={SANS} {...HALO}>
            <textPath href="#um-route" startOffset="50%" textAnchor="middle" dy="-14">SIGNAL ROUTE // CONNECTED</textPath>
          </text>
        </>
      )}

      {/* you */}
      {you && veryNear && (
        <g style={SANS} fill="#f1fbff">
          <path d={`M${you.x + 14} ${you.y + 8} L${you.x + 70} ${you.y + 46} H${you.x + 172}`} fill="none" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx={you.x + 172} cy={you.y + 46} r="4" fill="#22d3ee" />
          <Marker x={you.x} y={you.y} color="#22d3ee" />
          <g {...HALO}>
            <text x={you.x + 184} y={you.y + 40} fontSize="30" fontWeight="700">YOU //</text>
            <text x={you.x + 184} y={you.y + 72} fontSize="24" fill="#cfeeff">{(visitor?.city || "USER LOCATION").toUpperCase().slice(0, 12)}</text>
          </g>
        </g>
      )}
      {you && !veryNear && (
        <g style={SANS} fill="#f1fbff" {...HALO}>
          <Marker x={you.x} y={you.y} color="#22d3ee" />
          <text x={you.x + (youLeft ? -30 : 30)} y={you.y + (near ? 58 : 4)} textAnchor={youLeft ? "end" : "start"} fontSize="30" fontWeight="700">YOU //</text>
          <text x={you.x + (youLeft ? -30 : 30)} y={you.y + (near ? 90 : 36)} textAnchor={youLeft ? "end" : "start"} fontSize="26" fill="#cfeeff">
            {visitor?.city ? visitor.city.toUpperCase() : "USER LOCATION"}
          </text>
        </g>
      )}

      {/* Rajesh */}
      <g style={SANS} {...HALO}>
        <Marker x={me.x} y={me.y} color="#fb923c" />
        <text x={me.x - 30} y={me.y - 4} textAnchor="end" fontSize="28" fontWeight="700" fill="#fdba74">{ME.label}</text>
        <text x={me.x - 30} y={me.y + 28} textAnchor="end" fontSize="23" fill="#fcd9a8">{ME.coords}</text>
      </g>

      {/* readout column: Range / Signal / Link only */}
      <path d="M1252 290 V770" stroke="#67e8f9" strokeOpacity=".35" strokeWidth="2" strokeDasharray="3 8" />
      <g style={MONO} fill="#9fdcf5">
        <text x="1288" y="416" fontSize="22">RANGE</text>
        <text x="1288" y="466" fontSize="44" fill="#e8f8ff" fontWeight="700">{km !== null ? `${km.toLocaleString("en-US")} km` : "SCANNING…"}</text>
        <path d="M1288 510H1540" stroke="#67e8f9" strokeOpacity=".3" strokeWidth="2" />
        <text x="1288" y="566" fontSize="22">SIGNAL</text>
        <path d="M1288 602h30M1328 602h30M1368 602h30M1408 602h30" stroke="#67e8f9" strokeWidth="12" />
        <path d="M1448 602h30" stroke="#67e8f9" strokeOpacity=".3" strokeWidth="12" />
        <path d="M1288 646H1540" stroke="#67e8f9" strokeOpacity=".3" strokeWidth="2" />
        <text x="1288" y="696" fontSize="22">LINK</text>
        <text x="1288" y="738" fontSize="30" fill="#67e8f9" fontWeight="700">● ACTIVE</text>
      </g>

      {/* direct channel */}
      <path d="M330 778 V758 Q330 746 342 746 H1138 Q1150 746 1150 758 V778 Z" fill="#0a2038" stroke="#8fd3f4" strokeOpacity=".7" strokeWidth="2" />
      <text x="740" y="769" textAnchor="middle" fill="#e8f6ff" fontSize="25" style={SANS}>DIRECT CHANNEL // {maskEmail(email)}</text>
    </svg>
  );
}
