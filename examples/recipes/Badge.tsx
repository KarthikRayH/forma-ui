import { Flex, Badge } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Flex gap={9} style={{ maxWidth: 230, justifyContent: "center" }}>
      <Badge intent="success" dot {...args}>
        Active
      </Badge>
      <Badge intent="warning" dot {...args}>
        Pending
      </Badge>
      <Badge intent="info" dot {...args}>
        In review
      </Badge>
      <Badge intent="danger" dot {...args}>
        Failed
      </Badge>
    </Flex>
  );
}
