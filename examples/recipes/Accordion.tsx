import { Accordion } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Accordion
      type="single"
      collapsible
      items={[
        {
          value: "a",
          label: "What’s included?",
          content: "All components and four presets.",
        },
        {
          value: "b",
          label: "Can I customize it?",
          content: "Override CSS tokens.",
        },
      ]}
      {...args}
    />
  );
}
