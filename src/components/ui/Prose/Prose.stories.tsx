import { Prose } from "./Prose"
import Example from "../../../../examples/recipes/Prose"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Typography/Prose",
 component:Prose,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render prose content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Prose", Example, "variants")}
export const States={render:()=>matrix("Prose", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
