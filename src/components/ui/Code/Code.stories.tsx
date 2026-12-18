import { Code } from "./Code"
import Example from "../../../../examples/recipes/Code"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Typography/Code",
 component:Code,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render code content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Code", Example, "variants")}
export const States={render:()=>matrix("Code", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
