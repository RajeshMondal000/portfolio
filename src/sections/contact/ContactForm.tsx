import { useState } from "react";
import { Button } from "../../components/ui";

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
            <label htmlFor="name" className="mb-1 block text-sm font-medium">
              Your name
            </label>
            <input
              id="name"
              type="text"
              name="name"
              className="w-full resize-none rounded-lg border border-[var(--border)] bg-transparent p-3 outline-none focus-visible:ring-2 focus-visible:ring-[var(--secondary)]"
              autoComplete="name"
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium">
              Email address
            </label>
            <input
              id="email"
              type="email"
              name="email"
              className="w-full resize-none rounded-lg border border-[var(--border)] bg-transparent p-3 outline-none focus-visible:ring-2 focus-visible:ring-[var(--secondary)]"
              autoComplete="email"
              required
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-1 block text-sm font-medium">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              className="w-full resize-none rounded-lg border border-[var(--border)] bg-transparent p-3 outline-none focus-visible:ring-2 focus-visible:ring-[var(--secondary)]"
              required
            />
          </div>

          <div>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>
          </div>

          <p role="status" className="text-sm text-[var(--muted)]">
            {status}
          </p>
    </form>
  );
}
