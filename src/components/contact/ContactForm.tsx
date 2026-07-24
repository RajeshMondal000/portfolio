import { useState } from "react";

import { Button, Container } from "../../components/ui";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);

    window.location.href = `mailto:rajeshmondal10102004@gmail.com?subject=${subject}&body=${body}`;
    setStatus("Your email client should open with the message ready to send.");
  };

  return (
    <section>
      <Container>
        <form
          onSubmit={handleSubmit}
          aria-describedby="contact-form-status"
          className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8"
        >
          <div>
            <label htmlFor="name" className="mb-2 block font-medium">Your name</label>
            <input id="name" type="text" name="name" value={form.name} onChange={handleChange} className="w-full rounded-lg border border-[var(--border)] bg-transparent p-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--secondary)]" autoComplete="name" required />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block font-medium">Email address</label>
            <input id="email" type="email" name="email" value={form.email} onChange={handleChange} className="w-full rounded-lg border border-[var(--border)] bg-transparent p-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--secondary)]" autoComplete="email" required />
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block font-medium">Message</label>
            <textarea id="message" name="message" rows={6} value={form.message} onChange={handleChange} className="w-full rounded-lg border border-[var(--border)] bg-transparent p-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--secondary)]" required />
          </div>

          <Button type="submit">
            Send Message
          </Button>
          <p id="contact-form-status" role="status" className="text-sm text-[var(--muted)]">
            {status}
          </p>
        </form>
      </Container>
    </section>
  );
}
