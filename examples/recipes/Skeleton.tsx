import { Stack, Skeleton } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Stack>
      <Skeleton style={{ height: 40 }} {...args} />
      <Skeleton {...args} />
      <Skeleton style={{ width: "65%" }} {...args} />
    </Stack>
  );
}
