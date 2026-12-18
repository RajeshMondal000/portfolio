import { ContactRound } from "lucide-react";
import { useState } from "react";
import { contact } from "../../data/contact";
import { copyText, maskEmail } from "./email";

const email = contact.info.find((item) => item.title === "Email")?.value ?? "";

/** Steel terminal frame (SVG, 2036 x 1680): layered bevels, hatch plates, light modules, brackets, rivets. */
function Frame() {
  const rivets: [number, number][] = [[30, 30], [2006, 30], [30, 1650], [2006, 1650], [30, 840], [2006, 840], [1018, 14], [1018, 1666]];
  return (
    <svg className="term-frame" viewBox="0 0 2036 1680" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="tf-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6aa0c4" />
          <stop offset=".5" stopColor="#274a69" />
          <stop offset="1" stopColor="#4b7ea3" />
        </linearGradient>
        <linearGradient id="tf-inner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1f38" />
          <stop offset="1" stopColor="#06101f" />
        </linearGradient>
        <pattern id="tf-hatch" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="7" height="16" fill="#d8f2ff" />
        </pattern>
      </defs>

      {/* outer plate with stepped corner ears */}
      <path d="M44 0H230L250 20H1786L1806 0H1992L2036 44V240L2018 260V1420L2036 1440V1636L1992 1680H1806L1786 1660H250L230 1680H44L0 1636V1440L18 1420V260L0 240V44Z"
        fill="url(#tf-metal)" stroke="#a9defa" strokeOpacity=".9" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      {/* mid bevel + inner groove */}
      <path d="M52 12H222L242 32H1794L1814 12H1984L2024 52V236L2006 256V1424L2024 1444V1628L1984 1668H1814L1794 1648H242L222 1668H52L12 1628V1444L30 1424V256L12 236V52Z"
        fill="none" stroke="#e3f6ff" strokeOpacity=".4" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      <path d="M62 38H1974L1998 62V1618L1974 1642H62L38 1618V62Z" fill="url(#tf-inner)" stroke="#67e8f9" strokeOpacity=".6" strokeWidth="2" vectorEffect="non-scaling-stroke" />

      {/* hatch plates in the ears */}
      <g fill="url(#tf-hatch)" opacity=".85">
        <rect x="70" y="3" width="130" height="14" /><rect x="1836" y="3" width="130" height="14" />
        <rect x="70" y="1663" width="130" height="14" /><rect x="1836" y="1663" width="130" height="14" />
      </g>

      {/* top / bottom light modules */}
      <g vectorEffect="non-scaling-stroke">
        <path d="M640 24H1396L1376 44H660Z" fill="#0a2038" stroke="#8fd3f4" strokeOpacity=".7" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <path d="M640 1656H1396L1376 1636H660Z" fill="#0a2038" stroke="#8fd3f4" strokeOpacity=".7" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <path d="M700 34H1000M1040 34H1100" stroke="#22d3ee" strokeWidth="6" vectorEffect="non-scaling-stroke" />
        <path d="M1130 34H1330" stroke="#fb923c" strokeWidth="6" vectorEffect="non-scaling-stroke" />
        <path d="M700 1646H1100M1140 1646H1330" stroke="#22d3ee" strokeWidth="6" vectorEffect="non-scaling-stroke" />
        <path d="M1010 1646H1100" stroke="#a78bfa" strokeWidth="6" vectorEffect="non-scaling-stroke" />
      </g>

      {/* side modules: orange cores, vents, circuit traces */}
      <g vectorEffect="non-scaling-stroke">
        <path d="M6 640V880M2030 640V880" stroke="#fb923c" strokeWidth="8" vectorEffect="non-scaling-stroke" />
        <path d="M14 560V620M24 560V620M14 900V960M24 900V960M2022 560V620M2012 560V620M2022 900V960M2012 900V960" stroke="#0a2038" strokeOpacity=".85" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <path d="M30 330V470L48 488M2006 330V470L1988 488M30 1210V1350L48 1368M2006 1210V1350L1988 1368" fill="none" stroke="#9ad8f2" strokeOpacity=".55" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <path d="M330 30H520L538 48H620M1416 30H1620L1638 48H1720M330 1650H520L538 1632H620M1416 1650H1620L1638 1632H1720" fill="none" stroke="#9ad8f2" strokeOpacity=".5" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </g>

      {/* inner brackets + tick strip */}
      <g fill="none" stroke="#67e8f9" strokeOpacity=".7" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke">
        <path d="M66 96V62L82 52H116M1970 96V62L1954 52H1920M66 1584V1618L82 1628H116M1970 1584V1618L1954 1628H1920" vectorEffect="non-scaling-stroke" />
      </g>
      <path d="M300 56H1736M300 1624H1736" stroke="#67e8f9" strokeOpacity=".3" strokeWidth="2" strokeDasharray="2 12" vectorEffect="non-scaling-stroke" />
      <g fill="#cfeeff" opacity=".85">{rivets.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />)}</g>
    </svg>
  );
}

type Phase = "ready" | "sending" | "sent" | "error";

export default function ContactTerminal() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);
  const web3FormsAccessKey =
    import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? "24314d46-1f1a-40c1-9ae5-dbec82ef2fba";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPhase("sending");
    setNote("");
    const formElement = e.currentTarget;
    const formData = new FormData(formElement);
    try {
      formData.set("access_key", web3FormsAccessKey);
      formData.set("subject", "New portfolio contact form submission");
      formData.set("from_name", "Rajesh Mondal Portfolio");
      formData.set("replyto", String(formData.get("email") ?? ""));
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData });
      const data = await response.json().catch(() => null);
      if (response.ok && data?.success) {
        setPhase("sent");
        formElement.reset();
      } else {
        setPhase("error");
        setNote(data?.message || "");
      }
    } catch {
      setPhase("error");
    }
  };

  // The header status line doubles as feedback, so no extra text is needed.
  const status = {
    ready: "STATUS: READY // ENCRYPTED UPLINK",
    sending: "STATUS: TRANSMITTING...",
    sent: "STATUS: TRANSMISSION RECEIVED",
    error: note ? `STATUS: ${note.toUpperCase()}` : "STATUS: UPLINK ERROR // TRY AGAIN",
  }[phase];

  return (
    <div className="term">
      <Frame />
      <form className="term-form" onSubmit={handleSubmit}>
        {/* Honeypot: hidden from people, ticked only by spam bots. */}
        <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

        <div className="t-head" role="status">
          <span className="t-head-title">TRANSMISSION TERMINAL // EMAIL COMPOSER</span>
          <span className={`t-head-status t-head-status--${phase}`}><i /> {status}</span>
        </div>

        <div className="t-to">
          <span className="t-label">To:</span>
          <button
            type="button"
            className="t-field t-field--static t-copy"
            aria-label="Copy email address"
            onClick={async () => {
              setCopied(await copyText(email));
              window.setTimeout(() => setCopied(false), 2000);
            }}
          >
            <ContactRound size="1.9em" /> <span>{maskEmail(email)}</span>
            <small className="t-copy-hint">CLICK TO COPY</small>
            {copied && <em className="t-toast" role="status">Copied!</em>}
          </button>
        </div>

        <div className="t-from-heading">
          <span className="t-label">From:</span>
          <span className="t-from-divider" aria-hidden="true" />
        </div>
        <div className="t-name">
          <label htmlFor="name" className="t-label">Your name:</label>
          <input id="name" type="text" name="name" className="t-field" autoComplete="name" placeholder="Your name" required />
        </div>
        <div className="t-from">
          <label htmlFor="email" className="t-label">Your email:</label>
          <input id="email" type="email" name="email" className="t-field" autoComplete="email" placeholder="Your email address" required />
        </div>
        <div className="t-msg">
          <label htmlFor="message" className="t-label">Message:</label>
          <textarea id="message" name="message" className="t-field t-field--area" placeholder="Type transmission message here..." required />
        </div>

        <div className="t-send">
          <button
            type="submit"
            disabled={phase === "sending"}
            className="btn-primary inline-flex items-center gap-2 rounded-md px-5 py-2.5 font-semibold disabled:opacity-60"
          >
            {phase === "sending" ? "Sending..." : "Send Transmission"}
          </button>
        </div>
      </form>
    </div>
  );
}
