import { ContactRound } from "lucide-react";
import { useState } from "react";
import { contact } from "../../data/contact";

const email = contact.info.find((item) => item.title === "Email")?.value ?? "";

/** Steel terminal frame (SVG, coordinates 2036 x 1680): thin bezel, small corner ears. */
function Frame() {
  const hatch = "M120 14l-14 16M146 14l-14 16M172 14l-14 16";
  return (
    <svg className="term-frame" viewBox="0 0 2036 1680" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="tf-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5f93b8" />
          <stop offset=".5" stopColor="#274a69" />
          <stop offset="1" stopColor="#4b7ea3" />
        </linearGradient>
        <linearGradient id="tf-inner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1f38" />
          <stop offset="1" stopColor="#06101f" />
        </linearGradient>
      </defs>
      <path d="M44 0H230L250 20H1786L1806 0H1992L2036 44V240L2018 260V1420L2036 1440V1636L1992 1680H1806L1786 1660H250L230 1680H44L0 1636V1440L18 1420V260L0 240V44Z"
        fill="url(#tf-metal)" stroke="#a9defa" strokeOpacity=".85" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      <path d="M62 38H1974L1998 62V1618L1974 1642H62L38 1618V62Z" fill="url(#tf-inner)" stroke="#67e8f9" strokeOpacity=".55" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <g stroke="#e6f6ff" strokeOpacity=".8" strokeWidth="6" strokeLinecap="round" vectorEffect="non-scaling-stroke">
        <path d={hatch} />
        <path d={hatch} transform="translate(1756 0)" />
        <path d={hatch} transform="translate(0 1680) scale(1 -1)" />
        <path d={hatch} transform="translate(1756 1680) scale(1 -1)" />
      </g>
      <path d="M760 20H1276M760 1660H1276" stroke="#38d4f5" strokeWidth="5" vectorEffect="non-scaling-stroke" />
      <path d="M1400 20H1520M516 1660H636" stroke="#fb923c" strokeWidth="5" vectorEffect="non-scaling-stroke" />
      <path d="M6 700V850M2030 700V850" stroke="#fb923c" strokeWidth="7" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

type Phase = "ready" | "sending" | "sent" | "error";

export default function ContactTerminal() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [note, setNote] = useState("");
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
          <div className="t-field t-field--static"><ContactRound size="1.9em" /> <span>{email}</span></div>
        </div>

        <div className="t-from">
          <label htmlFor="email" className="t-label">From:</label>
          <input id="email" type="email" name="email" className="t-field" autoComplete="email" placeholder="Your email address" required />
        </div>
        <div className="t-name">
          <label htmlFor="name" className="t-label">Your name:</label>
          <input id="name" type="text" name="name" className="t-field" autoComplete="name" placeholder="Your name" required />
        </div>

        <div className="t-msg">
          <label htmlFor="message" className="t-label">Message:</label>
          <textarea id="message" name="message" className="t-field t-field--area" placeholder="Type transmission message here..." required />
        </div>

        <div className="t-send">
          <button
            type="submit"
            disabled={phase === "sending"}
            className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-sky-400 to-cyan-300 px-5 py-2.5 font-semibold text-slate-900 shadow-[0_0_24px_-4px_rgba(34,211,238,.9)] transition hover:brightness-110 disabled:opacity-60"
          >
            {phase === "sending" ? "Sending..." : "Send Transmission"}
          </button>
        </div>
      </form>
    </div>
  );
}
