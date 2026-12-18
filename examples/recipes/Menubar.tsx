import { Menubar } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Menubar
      menus={[
        { label: "File", items: [{ label: "Open" }] },
        { label: "Edit", items: [{ label: "Copy" }] },
      ]}
      {...args}
    />
  );
}
