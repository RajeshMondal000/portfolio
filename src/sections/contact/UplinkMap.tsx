import { contact } from "../../data/contact";
import { MAP_H, MAP_W, MAP_X, MAP_Y, WORLD_PATH, project } from "./worldPath";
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
    <g transform="translate(1330 330) scale(.5)" fill="none" stroke="#bfeaff" strokeLinecap="round" strokeLinejoin="round">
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

const SCREEN = "M36 244 L62 218 H1048 L1086 254 V320 L1122 356 H1558 L1582 380 V706 L1564 726 H58 L36 704 Z";
/** Dark outline behind text so labels stay readable on top of the land. */
const HALO = { stroke: "#06182b", strokeWidth: 6, paintOrder: "stroke" } as const;

export default function UplinkMap() {
  const visitor = useVisitorLocation();
  const me = project(ME.lat, ME.lon);
  const you = visitor ? project(visitor.lat, visitor.lon) : null;
  const km = visitor ? distanceKm(visitor.lat, visitor.lon, ME.lat, ME.lon) : null;
  const gap = you ? Math.hypot(you.x - me.x, you.y - me.y) : 0;
  const near = you !== null && gap < 170;

  let route: string | null = null;
  if (you && gap > 40) {
    const mx = (you.x + me.x) / 2;
    const my = (you.y + me.y) / 2;
    const arc = Math.min(150, gap * 0.38 + 24);
    route = `M${you.x.toFixed(0)} ${you.y.toFixed(0)} Q${mx.toFixed(0)} ${(my - arc).toFixed(0)} ${me.x.toFixed(0)} ${me.y.toFixed(0)}`;
  }

  // The YOU label sits on the side with more room (left/below when both pins are close).
  const youLeft = you ? (near ? true : you.x > MAP_X + MAP_W * 0.5) : false;

  const graticule: string[] = [];
  for (let lon = -150; lon <= 150; lon += 30) graticule.push(`M${project(0, lon).x.toFixed(0)} ${MAP_Y}V${(MAP_Y + MAP_H).toFixed(0)}`);
  for (let lat = -30; lat <= 60; lat += 30) graticule.push(`M${MAP_X} ${project(lat, 0).y.toFixed(0)}H${MAP_X + MAP_W}`);

  return (
    <svg className="uplink-map" viewBox="0 170 1600 590" role="img" aria-label="World map showing your approximate location and Rajesh's location in Kolkata, India">
      <defs>
        <linearGradient id="um-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5f93b8" />
          <stop offset=".5" stopColor="#2b5173" />
          <stop offset="1" stopColor="#4a7da2" />
        </linearGradient>
        <linearGradient id="um-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c2340" />
          <stop offset="1" stopColor="#07162a" />
        </linearGradient>
        <linearGradient id="um-land" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fbfe6" stopOpacity=".6" />
          <stop offset="1" stopColor="#2f6a98" stopOpacity=".42" />
        </linearGradient>
        <marker id="um-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10Z" fill="#e8f8ff" />
        </marker>
        <clipPath id="um-clip"><path d={SCREEN} /></clipPath>
      </defs>

      <Dish />

      {/* thin outer plate + screen */}
      <path d="M20 236 L54 202 H1060 L1100 242 V312 L1130 340 H1566 L1596 370 V716 L1572 742 H48 L20 714 Z" fill="url(#um-metal)" stroke="#a9defa" strokeOpacity=".85" strokeWidth="3" strokeLinejoin="round" />
      <path d={SCREEN} fill="url(#um-panel)" stroke="#67e8f9" strokeOpacity=".55" strokeWidth="2" strokeLinejoin="round" />
      <g stroke="#cfeeff" strokeOpacity=".75" strokeWidth="5" strokeLinecap="round">
        <path d="M110 214l12-12M136 214l12-12M162 214l12-12M110 734l12-12M136 734l12-12M162 734l12-12M1390 734l12-12M1416 734l12-12M1442 734l12-12" />
      </g>

      {/* header */}
      <path d="M36 264 H1066" stroke="#67e8f9" strokeOpacity=".4" strokeWidth="2" />
      <text x="58" y="254" fill="#e6f7ff" fontSize="27" fontWeight="700" letterSpacing=".6" style={SANS}>UPLINK MAP // TRANSMISSION ROUTING</text>
      <rect x="916" y="228" width="50" height="26" rx="4" fill="none" stroke="#67e8f9" strokeOpacity=".55" strokeWidth="2" />
      <rect x="974" y="228" width="56" height="26" rx="4" fill="none" stroke="#67e8f9" strokeOpacity=".55" strokeWidth="2" />

      {/* map */}
      <g clipPath="url(#um-clip)">
        <path d={graticule.join("")} stroke="#67e8f9" strokeOpacity=".16" strokeWidth="1.4" fill="none" />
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
      {you && (
        <g style={SANS} fill="#f1fbff" {...HALO}>
          <Marker x={you.x} y={you.y} color="#38d4f5" />
          <text x={you.x + (youLeft ? -30 : 30)} y={you.y + (near ? 54 : 4)} textAnchor={youLeft ? "end" : "start"} fontSize="30" fontWeight="700">YOU //</text>
          <text x={you.x + (youLeft ? -30 : 30)} y={you.y + (near ? 86 : 36)} textAnchor={youLeft ? "end" : "start"} fontSize="26" fill="#cfeeff">
            {visitor?.city ? visitor.city.toUpperCase() : "USER LOCATION"}
          </text>
        </g>
      )}

      {/* Rajesh */}
      <g style={SANS} {...HALO}>
        <Marker x={me.x} y={me.y} color="#fbbf24" />
        <text x={me.x + 30} y={me.y + 2} fontSize="28" fontWeight="700" fill="#fdba74">{ME.label}</text>
        <text x={me.x + 30} y={me.y + 34} fontSize="23" fill="#fcd9a8">{ME.coords}</text>
      </g>

      {/* readouts (kept from the original design) */}
      <g style={MONO} fill="#9fdcf5">
        <text x="1160" y="392" fontSize="18">RANGE</text>
        <text x="1160" y="426" fontSize="32" fill="#e8f8ff" fontWeight="700">{km !== null ? `${km.toLocaleString("en-US")} km` : "SCANNING…"}</text>
        <text x="1160" y="540" fontSize="18">SIGNAL</text>
        <path d="M1244 534h18M1270 534h18M1296 534h18M1322 534h18" stroke="#67e8f9" strokeWidth="7" />
        <path d="M1348 534h18" stroke="#67e8f9" strokeOpacity=".3" strokeWidth="7" />
        <text x="1160" y="572" fontSize="18">LINK <tspan fill="#86efac" fontWeight="700">● ACTIVE</tspan></text>
      </g>

      {/* mini charts */}
      <g fill="none" stroke="#9ad8f2" strokeOpacity=".7" strokeWidth="2">
        <rect x="1160" y="604" width="86" height="92" />
        <path d="M1170 682 q16 -44 30 -14 t36 -40" strokeOpacity=".9" />
        <rect x="1262" y="604" width="290" height="92" />
        <path d="M1262 635H1552M1262 666H1552M1322 604V696M1382 604V696M1442 604V696M1502 604V696" strokeOpacity=".22" strokeWidth="1.4" />
        <path d="M1274 684 C1320 676 1340 640 1376 650 S1426 690 1460 654 S1516 622 1542 638" stroke="#e8f8ff" strokeWidth="3.5" />
      </g>

      {/* direct channel */}
      <path d="M326 728 V710 Q326 698 338 698 H1102 Q1114 698 1114 710 V728 Z" fill="#0a2038" stroke="#8fd3f4" strokeOpacity=".7" strokeWidth="2" />
      <text x="720" y="720" textAnchor="middle" fill="#e8f6ff" fontSize="21" textLength="730" lengthAdjust="spacingAndGlyphs" style={SANS}>DIRECT CHANNEL // {email}</text>
    </svg>
  );
}
