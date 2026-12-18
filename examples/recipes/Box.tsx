import { Box } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Box
      style={{
        padding: 24,
        background: "var(--fu-secondary)",
        borderRadius: "var(--fu-radius)",
      }}
      {...args}
    >
      Content area
    </Box>
  );
}
