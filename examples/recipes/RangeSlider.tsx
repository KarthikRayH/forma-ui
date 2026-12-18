import { RangeSlider } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return <RangeSlider defaultValue={[20, 80]} {...args} />;
}
