import { DateRangePicker } from "./DateRangePicker"
import Example from "../../../../examples/recipes/DateRangePicker"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/DateRangePicker",
 component:DateRangePicker,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Choose a start and an end with linked date constraints."}}}
}
export const Default={}
export const Variants={render:()=>matrix("DateRangePicker", Example, "variants")}
export const States={render:()=>matrix("DateRangePicker", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
