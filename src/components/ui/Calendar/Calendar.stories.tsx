import { Calendar } from "./Calendar"
import Example from "../../../../examples/recipes/Calendar"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Data display/Calendar",
 component:Calendar,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Browse months and select a day, several dates or a range."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Calendar", Example, "variants")}
export const States={render:()=>matrix("Calendar", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
