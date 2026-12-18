import { ErrorMessage } from "./ErrorMessage"
import Example from "../../../../examples/recipes/ErrorMessage"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/ErrorMessage",
 component:ErrorMessage,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render error message content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("ErrorMessage", Example, "variants")}
export const States={render:()=>matrix("ErrorMessage", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
