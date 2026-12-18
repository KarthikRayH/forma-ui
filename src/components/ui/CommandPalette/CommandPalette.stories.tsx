import { CommandPalette } from "./CommandPalette"
import Example from "../../../../examples/recipes/CommandPalette"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Overlays/CommandPalette",
 component:CommandPalette,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Find and execute an action by typing its name."}}}
}
export const Default={}
export const Variants={render:()=>matrix("CommandPalette", Example, "variants")}
export const States={render:()=>matrix("CommandPalette", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
