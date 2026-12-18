import { NavigationMenu } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <NavigationMenu
      items={[
        { label: "Home", href: "#components", active: true },
        { label: "Docs", href: "#docs" },
      ]}
      {...args}
    />
  );
}
