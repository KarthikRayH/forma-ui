import { PasswordInput } from "./PasswordInput"
import Example from "../../../../examples/recipes/PasswordInput"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/PasswordInput",
 component:PasswordInput,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Reveal a password without changing its value."}}}
}
export const Default={}
export const Variants={render:()=>matrix("PasswordInput", Example, "variants")}
export const States={render:()=>matrix("PasswordInput", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
