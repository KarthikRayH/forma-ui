import { TagInput } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <TagInput
      aria-label="Tags"
      placeholder="New tag"
      defaultValue={["Design", "React"]}
      {...args}
    />
  );
}
