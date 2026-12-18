import { Container, Card } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Container {...args}>
      <Card>Centered content</Card>
    </Container>
  );
}
