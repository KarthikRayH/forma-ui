import { OTPInput } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return <OTPInput length={4} defaultValue="28" {...args} />;
}
