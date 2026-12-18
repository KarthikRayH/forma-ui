import { TimePicker } from "./TimePicker"
import Example from "../../../../examples/recipes/TimePicker"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/TimePicker",
 component:TimePicker,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Collect time input with native form and keyboard support."}}}
}
export const Default={}
export const Variants={render:()=>matrix("TimePicker", Example, "variants")}
export const States={render:()=>matrix("TimePicker", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
