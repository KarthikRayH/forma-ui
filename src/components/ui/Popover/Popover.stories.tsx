import { Popover } from "./Popover"
import Example from "../../../../examples/recipes/Popover"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Overlays/Popover",
 component:Popover,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Anchor additional content to a trigger."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Popover", Example, "variants")}
export const States={render:()=>matrix("Popover", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
