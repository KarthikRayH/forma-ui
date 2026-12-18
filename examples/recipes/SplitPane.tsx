import { SplitPane, Card } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <SplitPane
      start={<Card>Files</Card>}
      end={<Card>Preview</Card>}
      {...args}
    />
  );
}
