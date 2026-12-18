import { Breadcrumbs } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Breadcrumbs
      items={[{ label: "Home", href: "#components" }, { label: "Projects" }]}
      {...args}
    />
  );
}
