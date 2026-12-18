import { Spinner } from "./Spinner"
import Example from "../../../../examples/recipes/Spinner"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Feedback/Spinner",
 component:Spinner,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Indicate work in progress with an accessible label."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Spinner", Example, "variants")}
export const States={render:()=>matrix("Spinner", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
