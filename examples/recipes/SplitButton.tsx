import { SplitButton } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <SplitButton
      items={[{ label: "Save as draft" }, { label: "Export" }]}
      {...args}
    >
      Publish
    </SplitButton>
  );
}
