import { Slider } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return <Slider labels={["Volume"]} defaultValue={[65]} {...args} />;
}
