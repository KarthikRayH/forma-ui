import { Fieldset } from "./Fieldset"
import Example from "../../../../examples/recipes/Fieldset"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/Fieldset",
 component:Fieldset,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render fieldset content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Fieldset", Example, "variants")}
export const States={render:()=>matrix("Fieldset", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
