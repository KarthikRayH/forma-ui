import { FormField, Input } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <FormField label="Username" hint="Use letters and numbers." {...args}>
      <Input placeholder="alex" />
    </FormField>
  );
}
