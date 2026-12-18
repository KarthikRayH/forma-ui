import { DatePicker } from "./DatePicker"
import Example from "../../../../examples/recipes/DatePicker"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/DatePicker",
 component:DatePicker,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Collect date input with native form and keyboard support."}}}
}
export const Default={}
export const Variants={render:()=>matrix("DatePicker", Example, "variants")}
export const States={render:()=>matrix("DatePicker", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
