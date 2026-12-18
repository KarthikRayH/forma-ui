import { Sidebar } from "./Sidebar"
import Example from "../../../../examples/recipes/Sidebar"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Layout/Sidebar",
 component:Sidebar,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render sidebar content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Sidebar", Example, "variants")}
export const States={render:()=>matrix("Sidebar", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
