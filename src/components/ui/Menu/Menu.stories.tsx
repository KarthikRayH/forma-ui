import { Menu } from "./Menu"
import Example from "../../../../examples/recipes/Menu"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Navigation/Menu",
 component:Menu,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render a compact menu of commands."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Menu", Example, "variants")}
export const States={render:()=>matrix("Menu", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
