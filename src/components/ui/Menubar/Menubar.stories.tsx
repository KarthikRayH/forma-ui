import { Menubar } from "./Menubar"
import Example from "../../../../examples/recipes/Menubar"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Navigation/Menubar",
 component:Menubar,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Use arrow keys to traverse grouped application commands."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Menubar", Example, "variants")}
export const States={render:()=>matrix("Menubar", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
