import { Link } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Link href="#docs" {...args}>
      Read the documentation
    </Link>
  );
}
