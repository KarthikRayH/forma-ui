import { Timeline } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Timeline
      events={[
        { time: "09:20", label: "Draft created" },
        { time: "10:45", label: "Published" },
      ]}
      {...args}
    />
  );
}
