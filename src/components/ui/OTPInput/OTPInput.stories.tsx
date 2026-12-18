import { OTPInput } from "./OTPInput"
import Example from "../../../../examples/recipes/OTPInput"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/OTPInput",
 component:OTPInput,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Enter a one-time code with paste support."}}}
}
export const Default={}
export const Variants={render:()=>matrix("OTPInput", Example, "variants")}
export const States={render:()=>matrix("OTPInput", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
