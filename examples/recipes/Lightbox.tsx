import { Lightbox, Button } from "../../src/index";

import studio from "../assets/studio.webp";
export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Lightbox
      src={studio}
      alt="Studio headphones"
      trigger={<Button variant="outline">Open photo</Button>}
      {...args}
    />
  );
}
