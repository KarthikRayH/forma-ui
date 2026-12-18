import { ButtonGroup, Button } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <ButtonGroup aria-label="Changes" {...args}>
      <Button variant="outline">Cancel</Button>
      <Button>Save</Button>
    </ButtonGroup>
  );
}
