import { Collapsible } from "./Collapsible"
import Example from "../../../../examples/recipes/Collapsible"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Layout/Collapsible",
 component:Collapsible,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Reveal supplementary content on demand."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Collapsible", Example, "variants")}
export const States={render:()=>matrix("Collapsible", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
