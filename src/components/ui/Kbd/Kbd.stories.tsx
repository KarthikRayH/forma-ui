import { Kbd } from "./Kbd"
import Example from "../../../../examples/recipes/Kbd"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Typography/Kbd",
 component:Kbd,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render kbd content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Kbd", Example, "variants")}
export const States={render:()=>matrix("Kbd", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
