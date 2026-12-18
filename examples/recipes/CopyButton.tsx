import { CopyButton } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <CopyButton text="npm install ./forma-kit-ui-1.0.0.tgz" {...args}>
      Copy command
    </CopyButton>
  );
}
