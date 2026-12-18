import { Footer, Text, Link } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Footer {...args}>
      <Text>© Forma</Text>
      <Link href="#terms">Terms</Link>
    </Footer>
  );
}
