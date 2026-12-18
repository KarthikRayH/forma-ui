import { Tabs } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Tabs
      label="Content"
      items={[
        { label: "Overview", value: "a", content: "Project overview" },
        { label: "Activity", value: "b", content: "Latest activity" },
      ]}
      {...args}
    />
  );
}
