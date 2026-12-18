import { AlertDialog, Button } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <AlertDialog
      title="Publish changes?"
      description="Everyone on your team will see this update."
      trigger={<Button>Publish</Button>}
      {...args}
    />
  );
}
