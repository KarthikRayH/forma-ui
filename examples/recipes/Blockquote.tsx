import { Blockquote } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Blockquote {...args}>
      Good design is as little design as possible.
    </Blockquote>
  );
}
