import { Stack, HStack, Text, Spacer, Progress } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Stack>
      <HStack>
        <Text>Uploading</Text>
        <Spacer />
        <Text>68%</Text>
      </HStack>
      <Progress aria-label="Uploading" value={68} {...args} />
    </Stack>
  );
}
