import { ToggleGroup } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <ToggleGroup
      aria-label="Period"
      type="single"
      defaultValue="day"
      options={[
        { label: "Day", value: "day" },
        { label: "Week", value: "week" },
        { label: "Month", value: "month" },
      ]}
      {...args}
    />
  );
}
