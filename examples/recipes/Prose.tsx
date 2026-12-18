import { Prose } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Prose {...args}>
      <h2>Typography</h2>
      <p>Readable text starts with a comfortable line length.</p>
    </Prose>
  );
}
