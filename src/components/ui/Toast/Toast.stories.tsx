import { Toast } from "./Toast"
import Example from "../../../../examples/recipes/Toast"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Feedback/Toast",
 component:Toast,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Show queued notifications with swipe and keyboard dismissal."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Toast", Example, "variants")}
export const States={render:()=>matrix("Toast", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
