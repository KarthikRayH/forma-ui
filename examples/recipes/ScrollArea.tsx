import { ScrollArea, List } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <ScrollArea style={{ height: 126 }} {...args}>
      <List>
        {Array.from({ length: 20 }, (_, i) => (
          <li key={i}>Document {i + 1}</li>
        ))}
      </List>
    </ScrollArea>
  );
}
