import { FormField, Input } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <FormField label="Email address">
      <Input type="email" placeholder="you@example.com" {...args} />
    </FormField>
  );
}
