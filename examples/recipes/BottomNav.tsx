import { BottomNav, Link } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <BottomNav {...args}>
      <Link href="#components">Home</Link>
      <Link href="#saved">Saved</Link>
    </BottomNav>
  );
}
