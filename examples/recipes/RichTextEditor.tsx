import { RichTextEditor } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return <RichTextEditor defaultValue="<p>Edit this text</p>" {...args} />;
}
