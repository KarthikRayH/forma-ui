import { PasswordInput } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <PasswordInput
      aria-label="Password"
      defaultValue="example"
      autoComplete="new-password"
      {...args}
    />
  );
}
