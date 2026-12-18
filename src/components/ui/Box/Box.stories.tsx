import { Box } from "./Box"
import Example from "../../../../examples/recipes/Box"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Layout/Box",
 component:Box,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render box content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Box", Example, "variants")}
export const States={render:()=>matrix("Box", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
