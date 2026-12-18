import { FAB } from "../../src/index";
import { Plus } from "lucide-react";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <FAB
      aria-label="Create"
      style={{ position: "relative", inset: "auto" }}
      {...args}
    >
      <Plus size={20} />
    </FAB>
  );
}
