import { FAB } from "./FAB"
import Example from "../../../../examples/recipes/FAB"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Actions/FAB",
 component:FAB,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Float a primary action over content."}}}
}
export const Default={}
export const Variants={render:()=>matrix("FAB", Example, "variants")}
export const States={render:()=>matrix("FAB", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
