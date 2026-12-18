import { IconButton } from "./IconButton"
import Example from "../../../../examples/recipes/IconButton"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Actions/IconButton",
 component:IconButton,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Use a short action name for an icon-only button."}}}
}
export const Default={}
export const Variants={render:()=>matrix("IconButton", Example, "variants")}
export const States={render:()=>matrix("IconButton", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
