import { TimePicker } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <TimePicker aria-label="Meeting time" defaultValue="09:30" {...args} />
  );
}
