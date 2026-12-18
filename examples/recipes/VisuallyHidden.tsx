import { Button, VisuallyHidden } from "../../src/index";
import { Download } from "lucide-react";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Button>
      <Download size={18} />
      <VisuallyHidden {...args}>Download report</VisuallyHidden>
    </Button>
  );
}
