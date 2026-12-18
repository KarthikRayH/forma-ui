import { List } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <List {...args}>
      <li>Design tokens</li>
      <li>Components</li>
      <li>Examples</li>
    </List>
  );
}
