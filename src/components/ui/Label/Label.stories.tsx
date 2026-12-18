import { Label } from "./Label"
import Example from "../../../../examples/recipes/Label"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/Label",
 component:Label,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render label content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Label", Example, "variants")}
export const States={render:()=>matrix("Label", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
