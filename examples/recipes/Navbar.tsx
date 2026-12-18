import { Navbar, Link } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Navbar {...args}>
      <strong>Forma</strong>
      <Link href="#docs">Docs</Link>
    </Navbar>
  );
}
