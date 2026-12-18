import { AvatarGroup, Avatar } from "../../src/index";

import ami from "../assets/ami.webp";
import kai from "../assets/kai.jpg";
export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <AvatarGroup {...args}>
      <Avatar name="Ami Peña" src={ami} size={50} />
      <Avatar
        name="Alex Lee"
        size={50}
        style={{ background: "#ffdbb2", color: "#834318" }}
      />
      <Avatar name="Kai Park" src={kai} size={50} />
      <Avatar
        name="Mia Park"
        size={50}
        style={{ background: "#c9f3e2", color: "#166447" }}
      />
      <Avatar name="5 more" size={50}>
        +5
      </Avatar>
    </AvatarGroup>
  );
}
