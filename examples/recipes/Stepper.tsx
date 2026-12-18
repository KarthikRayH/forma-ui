import { Stepper } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return <Stepper steps={["Account", "Plan", "Pay"]} {...args} />;
}
