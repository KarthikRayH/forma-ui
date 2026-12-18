import { ContextMenu, Button } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <ContextMenu
      trigger={<Button variant="outline">Right-click here</Button>}
      items={[{ label: "Copy" }, { label: "Paste" }]}
      {...args}
    />
  );
}
