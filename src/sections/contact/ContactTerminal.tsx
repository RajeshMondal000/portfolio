import { TriangleAlert, ContactRound } from "lucide-react";
import { useState } from "react";
import { contact } from "../../data/contact";

const email = contact.info.find((item) => item.title === "Email")?.value ?? "";

/** Steel-blue beveled terminal frame, drawn as SVG and stretched behind the form. */
function Frame() {
  return (
    <svg className="term-frame" viewBox="0 0 640 560" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="tf-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5f93b8" />
          <stop offset=".5" stopColor="#274a69" />
          <stop offset="1" stopColor="#4b7ea3" />
        </linearGradient>
        <linearGradient id="tf-inner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a1c33" />
          <stop offset="1" stopColor="#06101f" />
        </linearGradient>
      </defs>
      <g vectorEffect="non-scaling-stroke">
        <path d="M36 0H604L640 36V524L604 560H36L0 524V36Z" fill="url(#tf-metal)" stroke="#8fd3f4" strokeOpacity=".8" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <path d="M44 14H596L626 44V516L596 546H44L14 516V44Z" fill="url(#tf-inner)" stroke="#67e8f9" strokeOpacity=".55" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        <path d="M26 2H614" stroke="none" />
        {/* cyan / orange accents */}
        <path d="M190 4H450" stroke="#38d4f5" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        <path d="M520 5H570M70 555H120" stroke="#fb923c" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        <path d="M200 556H440" stroke="#38d4f5" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        <path d="M5 170V250M635 170V250" stroke="#fb923c" strokeWidth="4" vectorEffect="non-scaling-stroke" />
        {/* corner rivets + diagonal bottom lines */}
        <g fill="#cfeeff" opacity=".75">
          <circle cx="30" cy="30" r="3" /><circle cx="610" cy="30" r="3" />
          <circle cx="30" cy="530" r="3" /><circle cx="610" cy="530" r="3" />
        </g>
        <path d="M14 470L70 520M626 470L570 520" stroke="#67e8f9" strokeOpacity=".4" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  );
}

export default function ContactTerminal() {
  const [status, setStatus] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const web3FormsAccessKey =
    import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? "24314d46-1f1a-40c1-9ae5-dbec82ef2fba";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("Transmitting...");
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
        setStatus("Transmission received. I will get back to you soon.");
        formElement.reset();
      } else {
        setStatus(data?.message || "Transmission failed. Please try again.");
      }
    } catch {
      setStatus("Uplink lost. Please check your network connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="term">
      <Frame />
      <div className="term-body">
        <div className="term-header">
          <span>TRANSMISSION TERMINAL // EMAIL COMPOSER</span>
          <span className="term-status"><i /> STATUS: READY // ENCRYPTED UPLINK</span>
        </div>

        <form onSubmit={handleSubmit} className="term-form">
          {/* Honeypot: hidden from people, ticked only by spam bots. */}
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

          <div className="term-to">
            <span className="term-label">To:</span>
            <div className="term-field term-field--static"><ContactRound size={18} /> <span>{email}</span></div>
          </div>

          <div className="term-row">
            <div>
              <label htmlFor="email" className="term-label">From:</label>
              <input id="email" type="email" name="email" className="term-field" autoComplete="email" placeholder="Your email address" required />
            </div>
            <div>
              <label htmlFor="name" className="term-label">Your name:</label>
              <input id="name" type="text" name="name" className="term-field" autoComplete="name" placeholder="Your name" required />
            </div>
          </div>

          <div>
            <label htmlFor="message" className="term-label">Message:</label>
            <textarea id="message" name="message" rows={4} className="term-field term-field--area" placeholder="Type transmission message here..." required />
          </div>

          <div className="term-send">
            <span className="term-chevrons" aria-hidden="true">»»»</span>
            <button type="submit" disabled={isSubmitting} className="term-button">
              <span>
                <TriangleAlert size={16} /> {isSubmitting ? "TRANSMITTING..." : "SEND TRANSMISSION"} <TriangleAlert size={16} />
              </span>
            </button>
            <span className="term-chevrons" aria-hidden="true">«««</span>
          </div>

          <p role="status" className="term-message">{status}</p>
        </form>
      </div>
    </div>
  );
}
