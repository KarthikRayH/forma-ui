import { Fieldset, Checkbox } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Fieldset {...args}>
      <legend>Preferences</legend>
      <label className="fu-choice">
        <Checkbox /> Product updates
      </label>
    </Fieldset>
  );
}
