import { Sidebar, SidebarNav, Link } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Sidebar {...args}>
      <SidebarNav>
        <Link href="#projects">Projects</Link>
        <Link href="#people">People</Link>
      </SidebarNav>
    </Sidebar>
  );
}
