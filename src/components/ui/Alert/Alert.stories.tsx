import { Alert } from "./Alert"
import Example from "../../../../examples/recipes/Alert"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Feedback/Alert",
 component:Alert,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Announce time-sensitive information with a visible status icon."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Alert", Example, "variants")}
export const States={render:()=>matrix("Alert", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
