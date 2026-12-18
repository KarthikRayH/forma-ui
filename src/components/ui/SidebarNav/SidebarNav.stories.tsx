import { SidebarNav } from "./SidebarNav"
import Example from "../../../../examples/recipes/SidebarNav"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Navigation/SidebarNav",
 component:SidebarNav,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render sidebar nav content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("SidebarNav", Example, "variants")}
export const States={render:()=>matrix("SidebarNav", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
