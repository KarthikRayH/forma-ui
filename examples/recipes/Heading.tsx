import { Heading } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Heading level={2} {...args}>
      Build with Forma
    </Heading>
  );
}
