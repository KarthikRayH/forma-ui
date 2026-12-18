import { VirtualList } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <VirtualList
      count={5000}
      height={140}
      rowHeight={32}
      renderRow={(i) => "Record " + (i + 1)}
      {...args}
    />
  );
}
