import { Timeline } from "./Timeline"
import Example from "../../../../examples/recipes/Timeline"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Data display/Timeline",
 component:Timeline,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Show an ordered sequence of events."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Timeline", Example, "variants")}
export const States={render:()=>matrix("Timeline", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
