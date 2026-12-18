import { Stepper } from "./Stepper"
import Example from "../../../../examples/recipes/Stepper"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Navigation/Stepper",
 component:Stepper,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Track and change a zero-based workflow step."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Stepper", Example, "variants")}
export const States={render:()=>matrix("Stepper", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
