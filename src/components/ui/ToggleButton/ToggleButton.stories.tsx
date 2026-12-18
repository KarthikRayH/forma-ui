import { ToggleButton } from "./ToggleButton"
import Example from "../../../../examples/recipes/ToggleButton"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Actions/ToggleButton",
 component:ToggleButton,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Toggle one pressed state."}}}
}
export const Default={}
export const Variants={render:()=>matrix("ToggleButton", Example, "variants")}
export const States={render:()=>matrix("ToggleButton", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
