import { Divider } from "./Divider"
import Example from "../../../../examples/recipes/Divider"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Layout/Divider",
 component:Divider,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Separate related sections horizontally or vertically."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Divider", Example, "variants")}
export const States={render:()=>matrix("Divider", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
