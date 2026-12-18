import { AspectRatio, Image } from "../../src/index";

import studio from "../assets/studio.webp";
export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <AspectRatio ratio={16 / 9} {...args}>
      <Image
        src={studio}
        alt="Studio headphones"
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </AspectRatio>
  );
}
