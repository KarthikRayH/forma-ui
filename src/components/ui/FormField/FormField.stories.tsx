import { FormField } from "./FormField"
import Example from "../../../../examples/recipes/FormField"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/FormField",
 component:FormField,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Connect a label, instructions and errors to one input."}}}
}
export const Default={}
export const Variants={render:()=>matrix("FormField", Example, "variants")}
export const States={render:()=>matrix("FormField", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
