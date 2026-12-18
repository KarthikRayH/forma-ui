import { CodeBlock } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <CodeBlock {...args}>
      {'const mode = "dark"\nconst preset = "mixed"'}
    </CodeBlock>
  );
}
