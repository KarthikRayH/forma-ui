import { ResizablePanels, Card } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <ResizablePanels
      direction="horizontal"
      panels={[<Card key="1">Left</Card>, <Card key="2">Right</Card>]}
      {...args}
    />
  );
}
