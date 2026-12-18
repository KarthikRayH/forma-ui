import { Rating } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return <Rating defaultValue="4" {...args} />;
}
