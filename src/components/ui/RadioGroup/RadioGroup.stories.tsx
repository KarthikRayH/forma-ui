import { RadioGroup } from "./RadioGroup"
import Example from "../../../../examples/recipes/RadioGroup"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/RadioGroup",
 component:RadioGroup,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Select a single option from a labeled set."}}}
}
export const Default={}
export const Variants={render:()=>matrix("RadioGroup", Example, "variants")}
export const States={render:()=>matrix("RadioGroup", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
