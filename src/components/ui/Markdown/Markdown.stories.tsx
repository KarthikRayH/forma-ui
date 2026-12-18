import { Markdown } from "./Markdown"
import Example from "../../../../examples/recipes/Markdown"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Utilities/Markdown",
 component:Markdown,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render Markdown with raw HTML disabled."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Markdown", Example, "variants")}
export const States={render:()=>matrix("Markdown", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
