import { MultiSelect } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <MultiSelect
      aria-label="Teams"
      size={3}
      defaultValue={["design"]}
      options={[
        { value: "design", label: "Design" },
        { value: "sales", label: "Sales" },
        { value: "product", label: "Product" },
      ]}
      {...args}
    />
  );
}
