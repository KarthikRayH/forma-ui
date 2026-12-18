import { Stack, Text, Divider } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Stack>
      <Text>Account</Text>
      <Divider {...args} />
      <Text>Preferences</Text>
    </Stack>
  );
}
