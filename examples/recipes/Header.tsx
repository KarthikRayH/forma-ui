import { Header, Heading, Button } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Header {...args}>
      <Heading>Projects</Heading>
      <Button>New</Button>
    </Header>
  );
}
