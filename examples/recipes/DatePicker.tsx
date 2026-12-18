import { DatePicker } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return <DatePicker aria-label="Date" defaultValue="2026-08-12" {...args} />;
}
