import { Blockquote } from "./Blockquote"
import Example from "../../../../examples/recipes/Blockquote"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Typography/Blockquote",
 component:Blockquote,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render blockquote content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Blockquote", Example, "variants")}
export const States={render:()=>matrix("Blockquote", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
