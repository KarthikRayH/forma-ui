import { Indicator, IconButton } from "../../src/index";
import { Bell } from "lucide-react";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Indicator label="3" {...args}>
      <IconButton variant="outline" aria-label="Notifications">
        <Bell size={20} />
      </IconButton>
    </Indicator>
  );
}
