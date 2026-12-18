import { NumberInput } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <NumberInput aria-label="Quantity" min={1} defaultValue={3} {...args} />
  );
}
