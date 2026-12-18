import { Result } from "./Result"
import Example from "../../../../examples/recipes/Result"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Feedback/Result",
 component:Result,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Explain an error or success and offer a next step."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Result", Example, "variants")}
export const States={render:()=>matrix("Result", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
