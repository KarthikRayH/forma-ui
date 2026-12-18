import { Stack, Button, Transition } from "../../src/index";

import { useState } from "react";
export default function Example({ args }: { args?: Record<string, unknown> }) {
  const [open, setOpen] = useState(false);

  return (
    <Stack>
      <Button variant="outline" onClick={() => setOpen(!open)}>
        Toggle visibility
      </Button>
      <Transition show={open} {...args}>
        Content revealed
      </Transition>
    </Stack>
  );
}
