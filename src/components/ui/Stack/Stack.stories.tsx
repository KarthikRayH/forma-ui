import { Stack } from "./Stack"
import Example from "../../../../examples/recipes/Stack"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Layout/Stack",
 component:Stack,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render stack content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Stack", Example, "variants")}
export const States={render:()=>matrix("Stack", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
