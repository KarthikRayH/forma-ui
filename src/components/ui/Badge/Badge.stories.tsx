import { Badge } from "./Badge"
import Example from "../../../../examples/recipes/Badge"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Feedback/Badge",
 component:Badge,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Label a category or state using text and an optional indicator."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Badge", Example, "variants")}
export const States={render:()=>matrix("Badge", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
