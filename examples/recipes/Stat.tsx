import { Stat, Badge } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Stat label="Total revenue" value="$24,560" {...args}>
      <Badge intent="success">+12.8%</Badge>
    </Stat>
  );
}
