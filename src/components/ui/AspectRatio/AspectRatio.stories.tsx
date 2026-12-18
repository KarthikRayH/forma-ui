import { AspectRatio } from "./AspectRatio"
import Example from "../../../../examples/recipes/AspectRatio"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Layout/AspectRatio",
 component:AspectRatio,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Reserve space for media before it loads."}}}
}
export const Default={}
export const Variants={render:()=>matrix("AspectRatio", Example, "variants")}
export const States={render:()=>matrix("AspectRatio", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
