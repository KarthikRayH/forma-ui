import { Combobox } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Combobox
      aria-label="Region"
      placeholder="Select a region"
      options={["Asia", "Europe", "Americas"]}
      {...args}
    />
  );
}
