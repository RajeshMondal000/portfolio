import { Button, Container } from "../components/ui";

export default function NotFound() {
  return (
    <Container>
      <div className="space-y-6 py-24 text-center">
        <h1 className="text-4xl font-bold sm:text-5xl">Page not found</h1>
        <p className="text-[var(--muted)]">
          This address doesn't match any page.
        </p>
        <Button to="/">Back to home</Button>
      </div>
    </Container>
  );
}
