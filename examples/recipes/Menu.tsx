import { Menu, Button } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Menu
      trigger={<Button variant="outline">Menu</Button>}
      items={[{ label: "New" }, { label: "Open" }]}
      {...args}
    />
  );
}
