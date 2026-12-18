import { ToggleGroup } from "./ToggleGroup"
import Example from "../../../../examples/recipes/ToggleGroup"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Actions/ToggleGroup",
 component:ToggleGroup,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Choose one or several options using roving focus."}}}
}
export const Default={}
export const Variants={render:()=>matrix("ToggleGroup", Example, "variants")}
export const States={render:()=>matrix("ToggleGroup", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
