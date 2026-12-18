import { Meter } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return <Meter aria-label="Storage" min={0} max={100} value={65} {...args} />;
}
