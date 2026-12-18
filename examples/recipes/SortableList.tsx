import { SortableList } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <SortableList
      defaultItems={[
        { id: "1", label: "Draft" },
        { id: "2", label: "Publish" },
      ]}
      {...args}
    />
  );
}
