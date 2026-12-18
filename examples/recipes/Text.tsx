import { Text } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return <Text {...args}>The quick brown fox jumps over the lazy dog.</Text>;
}
