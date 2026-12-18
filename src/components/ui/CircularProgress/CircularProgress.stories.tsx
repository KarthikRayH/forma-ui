import { CircularProgress } from "./CircularProgress"
import Example from "../../../../examples/recipes/CircularProgress"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Feedback/CircularProgress",
 component:CircularProgress,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Display progress in a compact ring."}}}
}
export const Default={}
export const Variants={render:()=>matrix("CircularProgress", Example, "variants")}
export const States={render:()=>matrix("CircularProgress", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
