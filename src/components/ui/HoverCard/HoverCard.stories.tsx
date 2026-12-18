import { HoverCard } from "./HoverCard"
import Example from "../../../../examples/recipes/HoverCard"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Overlays/HoverCard",
 component:HoverCard,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Anchor additional content to a trigger."}}}
}
export const Default={}
export const Variants={render:()=>matrix("HoverCard", Example, "variants")}
export const States={render:()=>matrix("HoverCard", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
