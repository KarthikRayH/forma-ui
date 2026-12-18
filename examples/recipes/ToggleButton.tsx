import { ToggleButton } from "../../src/index";
import { Heart } from "lucide-react";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <ToggleButton aria-label="Favorite" {...args}>
      <Heart size={18} /> Favorite
    </ToggleButton>
  );
}
