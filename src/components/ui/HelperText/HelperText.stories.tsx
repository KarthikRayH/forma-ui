import { HelperText } from "./HelperText"
import Example from "../../../../examples/recipes/HelperText"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/HelperText",
 component:HelperText,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render helper text content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("HelperText", Example, "variants")}
export const States={render:()=>matrix("HelperText", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
