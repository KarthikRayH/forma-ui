import { Table } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Table
      columns={[
        { key: "name", label: "Name" },
        { key: "role", label: "Role" },
      ]}
      rows={[
        { id: "1", name: "Alex", role: "Editor" },
        { id: "2", name: "Sam", role: "Admin" },
      ]}
      {...args}
    />
  );
}
