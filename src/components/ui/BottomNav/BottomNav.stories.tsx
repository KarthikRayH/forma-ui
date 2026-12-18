import { BottomNav } from "./BottomNav"
import Example from "../../../../examples/recipes/BottomNav"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Navigation/BottomNav",
 component:BottomNav,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render bottom nav content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("BottomNav", Example, "variants")}
export const States={render:()=>matrix("BottomNav", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
