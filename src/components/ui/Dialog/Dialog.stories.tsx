import { Dialog } from "./Dialog"
import Example from "../../../../examples/recipes/Dialog"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Overlays/Dialog",
 component:Dialog,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Open a labeled modal with focus management and Escape dismissal."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Dialog", Example, "variants")}
export const States={render:()=>matrix("Dialog", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
