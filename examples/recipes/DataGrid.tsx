import { DataGrid } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <DataGrid
      columns={[{ key: "name", label: "Project" }]}
      rows={[
        { id: "1", name: "Website" },
        { id: "2", name: "Mobile app" },
      ]}
      {...args}
    />
  );
}
