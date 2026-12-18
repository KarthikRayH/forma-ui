import { HStack, Avatar, Text, Badge } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <HStack {...args}>
      <Avatar name="Alex Kim" />
      <Text>Alex Kim</Text>
      <Badge intent="success">Online</Badge>
    </HStack>
  );
}
