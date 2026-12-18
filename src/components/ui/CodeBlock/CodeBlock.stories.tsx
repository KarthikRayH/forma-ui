import { CodeBlock } from "./CodeBlock"
import Example from "../../../../examples/recipes/CodeBlock"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Typography/CodeBlock",
 component:CodeBlock,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render code block content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("CodeBlock", Example, "variants")}
export const States={render:()=>matrix("CodeBlock", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
