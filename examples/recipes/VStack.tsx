import { VStack, Input, Button } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <VStack {...args}>
      <Input aria-label="Email" placeholder="Email address" />
      <Button>Subscribe</Button>
    </VStack>
  );
}
