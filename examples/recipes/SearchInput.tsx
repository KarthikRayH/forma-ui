import { SearchInput } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <SearchInput aria-label="Search" placeholder="Search projects…" {...args} />
  );
}
