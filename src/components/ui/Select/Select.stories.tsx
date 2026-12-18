import { Select } from "./Select"
import Example from "../../../../examples/recipes/Select"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/Select",
 component:Select,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Collect select input with native form and keyboard support."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Select", Example, "variants")}
export const States={render:()=>matrix("Select", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
