import { Meter } from "./Meter"
import Example from "../../../../examples/recipes/Meter"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Data display/Meter",
 component:Meter,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Display a measured value on a known scale."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Meter", Example, "variants")}
export const States={render:()=>matrix("Meter", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
