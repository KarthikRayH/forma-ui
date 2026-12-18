import { Grid } from "./Grid"
import Example from "../../../../examples/recipes/Grid"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Layout/Grid",
 component:Grid,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render grid content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Grid", Example, "variants")}
export const States={render:()=>matrix("Grid", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
