import { ScrollArea } from "./ScrollArea"
import Example from "../../../../examples/recipes/ScrollArea"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Layout/ScrollArea",
 component:ScrollArea,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Scroll overflow within a constrained viewport."}}}
}
export const Default={}
export const Variants={render:()=>matrix("ScrollArea", Example, "variants")}
export const States={render:()=>matrix("ScrollArea", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
