import { Drawer, Button, Switch } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Drawer
      title="Preferences"
      trigger={<Button variant="outline">Open drawer</Button>}
      {...args}
    >
      <label className="fu-choice">
        <Switch /> Email updates
      </label>
    </Drawer>
  );
}
