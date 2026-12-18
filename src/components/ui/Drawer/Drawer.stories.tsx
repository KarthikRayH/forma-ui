import { Drawer } from "./Drawer"
import Example from "../../../../examples/recipes/Drawer"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Overlays/Drawer",
 component:Drawer,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Present supporting content from the logical start or end edge."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Drawer", Example, "variants")}
export const States={render:()=>matrix("Drawer", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
