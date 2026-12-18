import { Code } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return <Code {...args}>npm run dev</Code>;
}
