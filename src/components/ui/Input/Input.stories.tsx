import { Input } from "./Input"
import Example from "../../../../examples/recipes/Input"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/Input",
 component:Input,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Collect text input with native form and keyboard support."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Input", Example, "variants")}
export const States={render:()=>matrix("Input", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
