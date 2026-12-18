import { CheckboxGroup } from "./CheckboxGroup"
import Example from "../../../../examples/recipes/CheckboxGroup"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/CheckboxGroup",
 component:CheckboxGroup,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Select any number of options from a labeled set."}}}
}
export const Default={}
export const Variants={render:()=>matrix("CheckboxGroup", Example, "variants")}
export const States={render:()=>matrix("CheckboxGroup", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
