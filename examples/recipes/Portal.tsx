import { Box, Portal, VisuallyHidden } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Box>
      Portal host
      <Portal {...args}>
        <VisuallyHidden>Portaled content</VisuallyHidden>
      </Portal>
    </Box>
  );
}
