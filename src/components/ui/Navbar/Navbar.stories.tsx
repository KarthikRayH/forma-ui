import { Navbar } from "./Navbar"
import Example from "../../../../examples/recipes/Navbar"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Navigation/Navbar",
 component:Navbar,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render navbar content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Navbar", Example, "variants")}
export const States={render:()=>matrix("Navbar", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
