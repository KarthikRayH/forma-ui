import { SplitButton } from "./SplitButton"
import Example from "../../../../examples/recipes/SplitButton"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Actions/SplitButton",
 component:SplitButton,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Pair the default action with a menu of alternatives."}}}
}
export const Default={}
export const Variants={render:()=>matrix("SplitButton", Example, "variants")}
export const States={render:()=>matrix("SplitButton", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
