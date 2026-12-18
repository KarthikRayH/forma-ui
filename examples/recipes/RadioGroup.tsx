import { RadioGroup } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <RadioGroup
      label="Billing"
      defaultValue="year"
      options={[
        { value: "month", label: "Monthly" },
        { value: "year", label: "Yearly" },
      ]}
      {...args}
    />
  );
}
