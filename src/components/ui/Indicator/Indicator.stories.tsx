import { Indicator } from "./Indicator"
import Example from "../../../../examples/recipes/Indicator"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Feedback/Indicator",
 component:Indicator,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Attach a count or status label to a control."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Indicator", Example, "variants")}
export const States={render:()=>matrix("Indicator", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
