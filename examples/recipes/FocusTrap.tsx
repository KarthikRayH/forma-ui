import { Box, FocusTrap, Button } from "../../src/index";

import { useState } from "react";
export default function Example({ args }: { args?: Record<string, unknown> }) {
  const [active, setActive] = useState(false);

  return (
    <Box>
      {active ? (
        <FocusTrap {...args}>
          <Button onClick={() => setActive(false)}>Release focus</Button>
        </FocusTrap>
      ) : (
        <Button onClick={() => setActive(true)}>Trap focus</Button>
      )}
    </Box>
  );
}
