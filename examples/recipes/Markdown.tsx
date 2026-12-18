import { Markdown } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return <Markdown {...args}>{"**Markdown** with *emphasis*."}</Markdown>;
}
