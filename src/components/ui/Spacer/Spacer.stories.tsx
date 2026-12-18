import { Spacer } from "./Spacer"
import Example from "../../../../examples/recipes/Spacer"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Layout/Spacer",
 component:Spacer,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render spacer content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Spacer", Example, "variants")}
export const States={render:()=>matrix("Spacer", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
