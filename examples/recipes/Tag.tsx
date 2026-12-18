import { Box, Button, Tag } from "../../src/index";

import { useState } from "react";
export default function Example({ args }: { args?: Record<string, unknown> }) {
  const [removed, setRemoved] = useState(false);

  return (
    <Box>
      {removed ? (
        <Button variant="outline" onClick={() => setRemoved(false)}>
          Restore tag
        </Button>
      ) : (
        <Tag onRemove={() => setRemoved(true)} {...args}>
          TypeScript
        </Tag>
      )}
    </Box>
  );
}
