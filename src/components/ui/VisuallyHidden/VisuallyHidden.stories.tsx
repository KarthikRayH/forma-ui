import { VisuallyHidden } from "./VisuallyHidden"
import Example from "../../../../examples/recipes/VisuallyHidden"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Utilities/VisuallyHidden",
 component:VisuallyHidden,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Include descriptive text for assistive technology."}}}
}
export const Default={}
export const Variants={render:()=>matrix("VisuallyHidden", Example, "variants")}
export const States={render:()=>matrix("VisuallyHidden", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
