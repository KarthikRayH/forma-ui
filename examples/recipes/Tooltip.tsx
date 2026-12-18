import { Tooltip, Button } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Tooltip
      trigger={<Button variant="outline">Hover or focus</Button>}
      {...args}
    >
      More information
    </Tooltip>
  );
}
