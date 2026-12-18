import { ErrorMessage } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return <ErrorMessage {...args}>Enter a valid email address.</ErrorMessage>;
}
