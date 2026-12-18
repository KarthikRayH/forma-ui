import { HoverCard, Link, Avatar } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <HoverCard trigger={<Link href="#team">@alex</Link>} {...args}>
      <Avatar name="Alex Kim" /> Alex Kim · Designer
    </HoverCard>
  );
}
