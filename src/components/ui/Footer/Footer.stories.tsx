import { Footer } from "./Footer"
import Example from "../../../../examples/recipes/Footer"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Layout/Footer",
 component:Footer,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render footer content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Footer", Example, "variants")}
export const States={render:()=>matrix("Footer", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
