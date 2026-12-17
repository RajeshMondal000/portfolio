import { contact } from "../../data/contact";
import { MAP_H, MAP_W, MAP_X, MAP_Y, WORLD_PATH, project } from "./worldPath";
import { useVisitorLocation } from "./useVisitorLocation";

/** Rajesh's position (Kolkata). Change these to move the orange marker. */
const ME = { lat: 22.57, lon: 88.36, label: "RAJESH // KOLKATA, INDIA", coords: "[ 22.57° N, 88.36° E ]" };

const MONO = { fontFamily: '"IBM Plex Mono", ui-monospace, monospace' } as const;

function distanceKm(aLat: number, aLon: number, bLat: number, bLon: number) {
  const rad = Math.PI / 180;
  const dLat = (bLat - aLat) * rad;
  const dLon = (bLon - aLon) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(aLat * rad) * Math.cos(bLat * rad) * Math.sin(dLon / 2) ** 2;
  return Math.round(12742 * Math.asin(Math.sqrt(h)));
}

function Dish() {
  return (
    <g transform="translate(538 58)" fill="none" stroke="#67e8f9" strokeLinecap="round">
      <ellipse cx="0" cy="22" rx="40" ry="9" strokeOpacity=".55" />
      <ellipse cx="0" cy="22" rx="28" ry="6" strokeOpacity=".4" />
      <path d="M0 22 V-6" strokeWidth="3" strokeOpacity=".8" />
      <g transform="rotate(-38 0 -14)">
        <ellipse cx="0" cy="-14" rx="26" ry="13" fill="#0c2a44" strokeWidth="1.6" />
        <ellipse cx="0" cy="-14" rx="17" ry="8" strokeOpacity=".6" />
        <ellipse cx="0" cy="-14" rx="8" ry="4" strokeOpacity=".5" />
        <path d="M0 -14 L26 -40" strokeOpacity=".7" />
      </g>
      <path d="M44 -52 a22 22 0 0 1 12 12 M50 -62 a34 34 0 0 1 18 18 M56 -72 a46 46 0 0 1 24 24" strokeOpacity=".7" />
    </g>
  );
}

export default function UplinkMap() {
  const visitor = useVisitorLocation();
  const me = project(ME.lat, ME.lon);
  const you = visitor ? project(visitor.lat, visitor.lon) : null;
  const km = visitor ? distanceKm(visitor.lat, visitor.lon, ME.lat, ME.lon) : null;

  let route: string | null = null;
  if (you && Math.hypot(you.x - me.x, you.y - me.y) > 8) {
    const mx = (you.x + me.x) / 2;
    const my = (you.y + me.y) / 2;
    const arc = Math.min(70, Math.hypot(you.x - me.x, you.y - me.y) * 0.4 + 10);
    route = `M${you.x.toFixed(1)} ${you.y.toFixed(1)} Q${mx.toFixed(1)} ${(my - arc).toFixed(1)} ${me.x.toFixed(1)} ${me.y.toFixed(1)}`;
  }

  const youOnRight = you ? you.x < MAP_X + MAP_W * 0.55 : true;
  const youLabel = visitor ? `${visitor.city ? visitor.city.toUpperCase() : "USER LOCATION"}` : "";
  const meLabelRight = me.x < MAP_X + MAP_W - 130;

  const graticule: string[] = [];
  for (let lon = -150; lon <= 150; lon += 30) {
    const x = project(0, lon).x;
    graticule.push(`M${x.toFixed(1)} ${MAP_Y}V${MAP_Y + MAP_H}`);
  }
  for (let lat = -30; lat <= 60; lat += 30) {
    const y = project(lat, 0).y;
    graticule.push(`M${MAP_X} ${y.toFixed(1)}H${MAP_X + MAP_W}`);
  }

  return (
    <svg className="uplink-map" viewBox="0 0 660 280" role="img" aria-label="World map showing your approximate location and Rajesh's location in Kolkata, India">
      <defs>
        <linearGradient id="um-frame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f2a45" stopOpacity=".95" />
          <stop offset="1" stopColor="#071526" stopOpacity=".95" />
        </linearGradient>
        <linearGradient id="um-land" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6fb4dc" stopOpacity=".55" />
          <stop offset="1" stopColor="#2f6a98" stopOpacity=".4" />
        </linearGradient>
        <clipPath id="um-clip"><rect x={MAP_X} y={MAP_Y} width={MAP_W} height={MAP_H} /></clipPath>
      </defs>

      <Dish />

      {/* frame */}
      <path d="M16 48 H452 L468 64 H600 L616 80 V252 L602 266 H16 L2 252 V62 Z" fill="url(#um-frame)" stroke="#5fc3ea" strokeOpacity=".85" strokeWidth="1.6" />
      <path d="M2 252 L16 266 M602 266 L616 252" stroke="#8b5cf6" strokeWidth="3" strokeLinecap="round" opacity=".7" />
      <path d="M24 262 H70 M560 262 H590" stroke="#8b5cf6" strokeWidth="3" opacity=".8" />
      <text x="16" y="66" fill="#d8f3ff" fontSize="10.5" letterSpacing=".6" style={MONO}>UPLINK MAP // TRANSMISSION ROUTING</text>
      <rect x="392" y="55" width="26" height="11" rx="2" fill="none" stroke="#67e8f9" strokeOpacity=".5" />
      <rect x="422" y="55" width="26" height="11" rx="2" fill="none" stroke="#67e8f9" strokeOpacity=".5" />

      {/* map */}
      <g clipPath="url(#um-clip)">
        <path d={graticule.join("")} stroke="#67e8f9" strokeOpacity=".12" strokeWidth=".6" fill="none" />
        <path d={WORLD_PATH} fill="url(#um-land)" stroke="#8fd3f4" strokeOpacity=".55" strokeWidth=".6" strokeLinejoin="round" />
      </g>

      {/* signal route */}
      {route && (
        <>
          <path d={route} fill="none" stroke="#67e8f9" strokeWidth="1.6" strokeDasharray="5 5" className="uplink-route" />
          <text fill="#bfeaff" fontSize="8.5" letterSpacing=".5" style={MONO}>
            <textPath href="#um-route-text" startOffset="30%">SIGNAL ROUTE // CONNECTED</textPath>
          </text>
          <path id="um-route-text" d={route} fill="none" />
        </>
      )}

      {/* you */}
      {you && (
        <g>
          <circle cx={you.x} cy={you.y} r="4" fill="#38d4f5" />
          <circle cx={you.x} cy={you.y} r="4" fill="none" stroke="#38d4f5" strokeWidth="1.5" className="uplink-pulse" />
          <text x={you.x + (youOnRight ? 10 : -10)} y={you.y - 8} textAnchor={youOnRight ? "start" : "end"} fill="#e8f8ff" fontSize="9.5" style={MONO}>
            <tspan fontWeight="700">YOU //</tspan>
            <tspan x={you.x + (youOnRight ? 10 : -10)} dy="11" fontSize="8.5" fill="#bfeaff">{youLabel}</tspan>
          </text>
        </g>
      )}

      {/* Rajesh */}
      <g>
        <circle cx={me.x} cy={me.y} r="4.5" fill="#fbbf24" />
        <circle cx={me.x} cy={me.y} r="4.5" fill="none" stroke="#f59e0b" strokeWidth="1.5" className="uplink-pulse" />
        <text x={me.x + (meLabelRight ? 11 : -11)} y={me.y - 4} textAnchor={meLabelRight ? "start" : "end"} fill="#fdba74" fontSize="9.5" fontWeight="700" style={MONO}>
          {ME.label}
          <tspan x={me.x + (meLabelRight ? 11 : -11)} dy="11" fontSize="8" fontWeight="400" fill="#fcd9a8">{ME.coords}</tspan>
        </text>
      </g>

      {/* readouts */}
      <g style={MONO} fontSize="8.5" fill="#9fdcf5">
        <text x="456" y="96">RANGE</text>
        <text x="456" y="112" fontSize="13" fill="#e8f8ff" fontWeight="700">{km !== null ? `${km.toLocaleString("en-US")} km` : "SCANNING…"}</text>
        <text x="456" y="136">SIGNAL</text>
        <path d="M456 148h10M470 148h10M484 148h10M498 148h10" stroke="#67e8f9" strokeWidth="3" />
        <path d="M512 148h10M526 148h10" stroke="#67e8f9" strokeOpacity=".3" strokeWidth="3" />
        <text x="456" y="176">LINK STATUS</text>
        <text x="456" y="190" fill="#86efac" fontWeight="700">● ACTIVE</text>
        <path d="M456 226 l16 -10 l14 6 l16 -22 l16 12 l18 -16 l14 8" fill="none" stroke="#67e8f9" strokeWidth="1.4" />
      </g>

      {/* direct channel */}
      <rect x="150" y="243" width="290" height="18" rx="4" fill="#06182b" stroke="#5fc3ea" strokeOpacity=".7" />
      <text x="295" y="255.5" textAnchor="middle" fill="#cfeeff" fontSize="9" style={MONO}>DIRECT CHANNEL // {contact.info.find((i) => i.title === "Email")?.value}</text>
    </svg>
  );
}
