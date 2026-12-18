import { SkipLink } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <SkipLink
      style={{
        position: "static",
        clipPath: "none",
        height: "auto",
        width: "auto",
      }}
      {...args}
    >
      Skip to content
    </SkipLink>
  );
}
