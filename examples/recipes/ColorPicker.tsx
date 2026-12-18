import { ColorPicker } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <ColorPicker aria-label="Brand color" defaultValue="#6243e9" {...args} />
  );
}
