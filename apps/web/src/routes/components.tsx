import { Button, Card, CardDescription, CardTitle } from "@ghosty-lab/ui";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/components")({
  component: Components,
});

function Components() {
  return (
    <div className="space-y-10">
      <h1 className="text-3xl font-bold text-ghost-950">Components</h1>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-ghost-950">Button</h2>
        <Card className="flex flex-wrap items-center gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button disabled>Disabled</Button>
        </Card>
        <Card className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </Card>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-ghost-950">Card</h2>
        <Card>
          <CardTitle>Card title</CardTitle>
          <CardDescription>
            Cards group related content behind a soft border and shadow.
          </CardDescription>
        </Card>
      </section>
    </div>
  );
}
