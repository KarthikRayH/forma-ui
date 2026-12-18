import { Radio } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <label className="fu-choice">
      <Radio defaultChecked {...args} /> Monthly
    </label>
  );
}
