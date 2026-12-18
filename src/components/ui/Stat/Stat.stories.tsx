import { Stat } from "./Stat"
import Example from "../../../../examples/recipes/Stat"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Data display/Stat",
 component:Stat,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Summarize one metric with optional supporting context."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Stat", Example, "variants")}
export const States={render:()=>matrix("Stat", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
