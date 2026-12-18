import { DropdownMenu, Button } from "../../src/index";
import { ChevronDown } from "lucide-react";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <DropdownMenu
      trigger={
        <Button variant="outline">
          Options <ChevronDown size={16} />
        </Button>
      }
      items={[{ label: "Edit" }, { label: "Duplicate" }]}
      {...args}
    />
  );
}
