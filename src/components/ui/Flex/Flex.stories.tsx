import { Flex } from "./Flex"
import Example from "../../../../examples/recipes/Flex"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Layout/Flex",
 component:Flex,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render flex content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Flex", Example, "variants")}
export const States={render:()=>matrix("Flex", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
