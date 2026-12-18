import { Select } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Select
      aria-label="Role"
      options={[
        { value: "admin", label: "Administrator" },
        { value: "editor", label: "Editor" },
      ]}
      {...args}
    />
  );
}
