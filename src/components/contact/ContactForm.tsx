import { useState } from "react";
import { Button, Container } from "../../components/ui";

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
      formData.set("from_name", "MyPortfolio");
      formData.set("replyto", String(formData.get("email") ?? ""));
      formData.set("botcheck", "");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json().catch(() => null);

      if (response.ok && data?.success) {
        setStatus("Message sent successfully! I will get back to you soon.");
        formElement.reset();
      } else {
        setStatus(
          data?.message || "Something went wrong. Please try again."
        );
      }
    } catch (error) {
      setStatus("Failed to send message. Please check your network connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section>
      <Container>
        <form
          onSubmit={handleSubmit}
          aria-describedby="contact-form-status"
          className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8"
        >
          <input type="hidden" name="access_key" value={web3FormsAccessKey} />
          <input
            type="hidden"
            name="subject"
            value="New portfolio contact form submission"
          />
          <input type="hidden" name="from_name" value="Rajesh Mondal Portfolio" />
          <input type="hidden" name="replyto" value="" />
          <input type="hidden" name="botcheck" value="" />

          <div>
            <label htmlFor="name" className="mb-2 block font-medium">
              Your name
            </label>
            <input
              id="name"
              type="text"
              name="name"
              className="w-full rounded-lg border border-[var(--border)] bg-transparent p-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--secondary)]"
              autoComplete="name"
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block font-medium">
              Email address
            </label>
            <input
              id="email"
              type="email"
              name="email"
              className="w-full rounded-lg border border-[var(--border)] bg-transparent p-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--secondary)]"
              autoComplete="email"
              required
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block font-medium">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              className="w-full rounded-lg border border-[var(--border)] bg-transparent p-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--secondary)]"
              required
            />
          </div>

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send Message"}
          </Button>

          {status && (
            <p
              id="contact-form-status"
              role="status"
              className="text-sm text-[var(--muted)]"
            >
              {status}
            </p>
          )}
        </form>
      </Container>
    </section>
  );
}