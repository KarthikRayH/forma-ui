import { Pagination } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return <Pagination pages={8} defaultPage={2} {...args} />;
}
