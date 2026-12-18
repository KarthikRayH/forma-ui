import { Image } from "../../src/index";

import studio from "../assets/studio.webp";
export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Image
      alt="Studio headphones"
      src={studio}
      style={{ height: 146, width: "100%", objectFit: "cover" }}
      {...args}
    />
  );
}
