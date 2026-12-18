import { SidebarNav, Link } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <SidebarNav {...args}>
      <Link href="#components">Components</Link>
      <Link href="#examples">Examples</Link>
    </SidebarNav>
  );
}
