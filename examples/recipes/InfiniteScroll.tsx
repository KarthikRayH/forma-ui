import { ScrollArea, InfiniteScroll, Text } from "../../src/index";

import { useState } from "react";
export default function Example({ args }: { args?: Record<string, unknown> }) {
  const [count, setCount] = useState(10);

  return (
    <ScrollArea style={{ height: 142 }}>
      <InfiniteScroll
        hasMore={count < 50}
        loadMore={() => setCount((n) => n + 5)}
        {...args}
      >
        {Array.from({ length: count }, (_, i) => (
          <Text key={i}>Item {i + 1}</Text>
        ))}
      </InfiniteScroll>
    </ScrollArea>
  );
}
