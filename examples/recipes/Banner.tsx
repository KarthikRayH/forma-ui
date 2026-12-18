import { Banner } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return <Banner {...args}>New updates are available</Banner>;
}
