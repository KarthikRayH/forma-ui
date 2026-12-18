import { Heading } from "./Heading"
import Example from "../../../../examples/recipes/Heading"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Typography/Heading",
 component:Heading,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render heading content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Heading", Example, "variants")}
export const States={render:()=>matrix("Heading", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
