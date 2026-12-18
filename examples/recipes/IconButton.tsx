import { IconButton } from "../../src/index";
import { Download } from "lucide-react";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <IconButton variant="outline" aria-label="Download" {...args}>
      <Download size={19} />
    </IconButton>
  );
}
