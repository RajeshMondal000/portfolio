import { socialLinks } from "../../data/social";

import { Button, Container } from "../../components/ui";

export default function SocialLinks() {
  return (
    <div>
      <Container>
        <div className="flex flex-wrap justify-center gap-4">
          {socialLinks.map((social) => (
            <Button
              key={social.name}
              href={social.url}
              newTab={social.url.startsWith("https")}
            >
              {social.name}
            </Button>
          ))}
        </div>
      </Container>
    </div>
  );
}
