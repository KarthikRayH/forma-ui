import { Popover, Button } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Popover
      trigger={<Button variant="outline">View details</Button>}
      {...args}
    >
      Visible to your team
    </Popover>
  );
}
