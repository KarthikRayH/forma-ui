import { Dialog, Button } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Dialog
      title="Project details"
      description="Review your project settings."
      trigger={<Button variant="outline">Open dialog</Button>}
      {...args}
    >
      Workspace access is private.
    </Dialog>
  );
}
