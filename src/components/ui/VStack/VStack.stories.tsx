import { VStack } from "./VStack"
import Example from "../../../../examples/recipes/VStack"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Layout/VStack",
 component:VStack,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render vstack content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("VStack", Example, "variants")}
export const States={render:()=>matrix("VStack", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
