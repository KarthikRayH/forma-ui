import { Progress } from "./Progress"
import Example from "../../../../examples/recipes/Progress"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Feedback/Progress",
 component:Progress,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Show determinate or indeterminate progress."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Progress", Example, "variants")}
export const States={render:()=>matrix("Progress", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
