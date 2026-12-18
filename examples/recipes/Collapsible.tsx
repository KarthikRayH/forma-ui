import { Collapsible } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Collapsible label="Show details" {...args}>
      Updated today
    </Collapsible>
  );
}
