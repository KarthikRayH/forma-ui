import { HStack } from "./HStack"
import Example from "../../../../examples/recipes/HStack"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Layout/HStack",
 component:HStack,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render hstack content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("HStack", Example, "variants")}
export const States={render:()=>matrix("HStack", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
