import { Avatar } from "../../src/index";

import ami from "../assets/ami.webp";
export default function Example({ args }: { args?: Record<string, unknown> }) {
  return <Avatar name="Ami Peña" size={64} src={ami} {...args} />;
}
