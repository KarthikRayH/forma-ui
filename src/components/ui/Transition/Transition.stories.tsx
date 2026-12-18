import { Transition } from "./Transition"
import Example from "../../../../examples/recipes/Transition"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Utilities/Transition",
 component:Transition,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Animate entry while honoring reduced motion."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Transition", Example, "variants")}
export const States={render:()=>matrix("Transition", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
