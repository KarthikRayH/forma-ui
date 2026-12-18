import { Result, Link } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Result status={404} {...args}>
      <Link href="#components">Go home</Link>
    </Result>
  );
}
