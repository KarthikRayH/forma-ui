import { AlertDialog } from "./AlertDialog"
import Example from "../../../../examples/recipes/AlertDialog"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Overlays/AlertDialog",
 component:AlertDialog,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Confirm an action with initial focus on Cancel."}}}
}
export const Default={}
export const Variants={render:()=>matrix("AlertDialog", Example, "variants")}
export const States={render:()=>matrix("AlertDialog", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
