import { CommandPalette, Button, Kbd } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <CommandPalette
      trigger={
        <Button variant="outline">
          Commands <Kbd>⌘ K</Kbd>
        </Button>
      }
      items={[{ label: "New project" }, { label: "Invite a member" }]}
      {...args}
    />
  );
}
