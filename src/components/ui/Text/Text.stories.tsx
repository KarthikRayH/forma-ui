import { Text } from "./Text"
import Example from "../../../../examples/recipes/Text"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Typography/Text",
 component:Text,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render text content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Text", Example, "variants")}
export const States={render:()=>matrix("Text", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
