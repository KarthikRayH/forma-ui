import { Button } from "../../src/index";
import { Plus } from "lucide-react";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Button {...args}>
      <Plus size={18} aria-hidden />
      Create project
    </Button>
  );
}
