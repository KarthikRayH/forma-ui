import { HelperText } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return <HelperText {...args}>Use at least eight characters.</HelperText>;
}
