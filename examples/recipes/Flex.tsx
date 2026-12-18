import { Flex, Badge } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Flex {...args}>
      <Badge>Design</Badge>
      <Badge intent="info">Product</Badge>
      <Badge intent="success">Engineering</Badge>
    </Flex>
  );
}
