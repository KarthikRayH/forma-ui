import { DateRangePicker } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <DateRangePicker defaultValue={["2026-08-01", "2026-08-15"]} {...args} />
  );
}
