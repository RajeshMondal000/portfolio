import { useState } from "react";
import { Send } from "lucide-react";

export default function ContactForm() {
  const [status, setStatus] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const web3FormsAccessKey =
    import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ??
    "24314d46-1f1a-40c1-9ae5-dbec82ef2fba";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("Sending message...");

    const formElement = e.currentTarget;
    const formData = new FormData(formElement);

    try {
      formData.set("access_key", web3FormsAccessKey);
      formData.set("subject", "New portfolio contact form submission");
      formData.set("from_name", "Rajesh Mondal Portfolio");
      formData.set("replyto", String(formData.get("email") ?? ""));

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json().catch(() => null);

      if (response.ok && data?.success) {
        setStatus("Message sent successfully! I will get back to you soon.");
        formElement.reset();
      } else {
        setStatus(data?.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus(
        "Failed to send message. Please check your network connection.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
          onSubmit={handleSubmit}
          className="grid gap-3 sm:grid-cols-2 [&>*:nth-child(n+4)]:sm:col-span-2"
        >
          {/* Honeypot: hidden from people, ticked only by spam bots. */}
          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-semibold text-white">
              Your name
            </label>
            <input
              id="name"
              type="text"
              name="name"
              className="w-full rounded-md border border-cyan-300/40 bg-[#0b1626] p-3 text-white outline-none transition placeholder:text-slate-300 focus:border-cyan-300 focus:shadow-[0_0_14px_-2px_rgba(34,211,238,.6)]"
              autoComplete="name"
              placeholder="Your name"
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-semibold text-white">
              Email address
            </label>
            <input
              id="email"
              type="email"
              name="email"
              className="w-full rounded-md border border-cyan-300/40 bg-[#0b1626] p-3 text-white outline-none transition placeholder:text-slate-300 focus:border-cyan-300 focus:shadow-[0_0_14px_-2px_rgba(34,211,238,.6)]"
              autoComplete="email"
              placeholder="Email address"
              required
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-1 block text-sm font-semibold text-white">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Message"
              className="w-full rounded-md border border-cyan-300/40 bg-[#0b1626] p-3 text-white outline-none transition placeholder:text-slate-300 focus:border-cyan-300 focus:shadow-[0_0_14px_-2px_rgba(34,211,238,.6)]"
              required
            />
          </div>

          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-sky-400 to-cyan-300 px-5 py-2.5 font-semibold text-slate-900 shadow-[0_0_24px_-4px_rgba(34,211,238,.9)] transition hover:brightness-110 disabled:opacity-60"
            >
              <Send size={16} />
              {isSubmitting ? "Sending..." : "Send Transmission"}
            </button>
          </div>

          <p role="status" className="text-sm text-cyan-100">
            {status}
          </p>
    </form>
  );
}
