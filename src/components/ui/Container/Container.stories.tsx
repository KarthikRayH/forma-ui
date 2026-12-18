import { Container } from "./Container"
import Example from "../../../../examples/recipes/Container"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Layout/Container",
 component:Container,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render container content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Container", Example, "variants")}
export const States={render:()=>matrix("Container", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
