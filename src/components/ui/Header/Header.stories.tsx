import { Header } from "./Header"
import Example from "../../../../examples/recipes/Header"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Layout/Header",
 component:Header,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render header content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Header", Example, "variants")}
export const States={render:()=>matrix("Header", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
