import Button from "../ui/Button";

/**
 * Hero call-to-action buttons.
 */

export default function HeroButtons() {
  return (
    <div className="mt-8 flex gap-4">

      <Button>

        View Projects

      </Button>

      <Button variant="secondary">

        Download Resume

      </Button>

    </div>
  );
}