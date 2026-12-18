import { NumberInput } from "./NumberInput"
import Example from "../../../../examples/recipes/NumberInput"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/NumberInput",
 component:NumberInput,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Collect number input with native form and keyboard support."}}}
}
export const Default={}
export const Variants={render:()=>matrix("NumberInput", Example, "variants")}
export const States={render:()=>matrix("NumberInput", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
