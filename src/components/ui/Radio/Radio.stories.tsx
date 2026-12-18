import { Radio } from "./Radio"
import Example from "../../../../examples/recipes/Radio"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/Radio",
 component:Radio,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Collect radio input with native form and keyboard support."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Radio", Example, "variants")}
export const States={render:()=>matrix("Radio", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
