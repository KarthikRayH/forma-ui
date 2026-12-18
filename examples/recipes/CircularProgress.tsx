import { CircularProgress } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return <CircularProgress aria-label="Storage" value={72} {...args} />;
}
