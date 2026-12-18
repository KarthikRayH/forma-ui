import { Carousel, Card } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Carousel aria-label="Projects" {...args}>
      <Card>Mobile app</Card>
      <Card>Website</Card>
    </Carousel>
  );
}
