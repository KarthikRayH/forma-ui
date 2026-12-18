import { EmptyState } from "./EmptyState"
import Example from "../../../../examples/recipes/EmptyState"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Feedback/EmptyState",
 component:EmptyState,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render empty state content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("EmptyState", Example, "variants")}
export const States={render:()=>matrix("EmptyState", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
