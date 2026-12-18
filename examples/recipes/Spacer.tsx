import { HStack, Text, Spacer, Badge } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <HStack>
      <Text>Storage</Text>
      <Spacer {...args} />
      <Badge>12 GB</Badge>
    </HStack>
  );
}
