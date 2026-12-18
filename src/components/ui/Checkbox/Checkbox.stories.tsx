import { Checkbox } from "./Checkbox"
import Example from "../../../../examples/recipes/Checkbox"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/Checkbox",
 component:Checkbox,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Collect checkbox input with native form and keyboard support."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Checkbox", Example, "variants")}
export const States={render:()=>matrix("Checkbox", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
