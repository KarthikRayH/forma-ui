import { Icon } from "../../src/index";
import { Star } from "lucide-react";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Icon aria-label="Star" {...args}>
      <Star size={28} />
    </Icon>
  );
}
