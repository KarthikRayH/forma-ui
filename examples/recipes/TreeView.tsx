import { TreeView } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <TreeView
      aria-label="Files"
      defaultExpanded={["1"]}
      nodes={[
        {
          id: "1",
          label: "Projects",
          children: [{ id: "2", label: "Mobile app" }],
        },
      ]}
      {...args}
    />
  );
}
