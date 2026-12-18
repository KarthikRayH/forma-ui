import { Textarea } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Textarea
      aria-label="Feedback"
      placeholder="Share your feedback…"
      {...args}
    />
  );
}
