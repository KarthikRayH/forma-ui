import { Stack, Heading, Text, Button } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Stack {...args}>
      <Heading>Team members</Heading>
      <Text>Manage workspace access.</Text>
      <Button>Invite people</Button>
    </Stack>
  );
}
