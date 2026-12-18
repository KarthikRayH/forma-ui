import { DescriptionList } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <DescriptionList
      items={[
        { term: "Plan", description: "Pro" },
        { term: "Seats", description: "12" },
      ]}
      {...args}
    />
  );
}
