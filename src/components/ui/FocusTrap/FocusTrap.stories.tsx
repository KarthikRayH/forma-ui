import { FocusTrap } from "./FocusTrap"
import Example from "../../../../examples/recipes/FocusTrap"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Utilities/FocusTrap",
 component:FocusTrap,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Keep focus inside a temporary interactive region."}}}
}
export const Default={}
export const Variants={render:()=>matrix("FocusTrap", Example, "variants")}
export const States={render:()=>matrix("FocusTrap", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
