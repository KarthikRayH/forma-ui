import { CopyButton } from "./CopyButton"
import Example from "../../../../examples/recipes/CopyButton"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Actions/CopyButton",
 component:CopyButton,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Copy text and announce success or failure."}}}
}
export const Default={}
export const Variants={render:()=>matrix("CopyButton", Example, "variants")}
export const States={render:()=>matrix("CopyButton", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
