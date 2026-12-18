import { Label } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return <Label {...args}>Project name</Label>;
}
