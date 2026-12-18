import { Checkbox } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <label className="fu-choice">
      <Checkbox defaultChecked {...args} /> Remember me
    </label>
  );
}
