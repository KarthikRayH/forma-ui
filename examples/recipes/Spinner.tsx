import { Spinner } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Spinner style={{ fontSize: 32, color: "var(--fu-primary)" }} {...args} />
  );
}
