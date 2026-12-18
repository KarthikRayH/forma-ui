import { Skeleton } from "./Skeleton"
import Example from "../../../../examples/recipes/Skeleton"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Feedback/Skeleton",
 component:Skeleton,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Represent loading content while preserving its space."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Skeleton", Example, "variants")}
export const States={render:()=>matrix("Skeleton", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
