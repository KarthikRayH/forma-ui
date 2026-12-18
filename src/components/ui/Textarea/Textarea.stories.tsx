import { Textarea } from "./Textarea"
import Example from "../../../../examples/recipes/Textarea"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/Textarea",
 component:Textarea,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Collect textarea input with native form and keyboard support."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Textarea", Example, "variants")}
export const States={render:()=>matrix("Textarea", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
