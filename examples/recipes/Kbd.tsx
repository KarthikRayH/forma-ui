import { HStack, Kbd } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <HStack>
      <Kbd {...args}>⌘</Kbd>
      <Kbd {...args}>K</Kbd>
    </HStack>
  );
}
