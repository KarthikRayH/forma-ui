import { Alert } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Alert intent="success" {...args}>
      Changes saved successfully
    </Alert>
  );
}
