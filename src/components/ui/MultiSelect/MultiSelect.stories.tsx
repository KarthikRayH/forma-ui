import { MultiSelect } from "./MultiSelect"
import Example from "../../../../examples/recipes/MultiSelect"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/MultiSelect",
 component:MultiSelect,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Select multiple values in a native list box."}}}
}
export const Default={}
export const Variants={render:()=>matrix("MultiSelect", Example, "variants")}
export const States={render:()=>matrix("MultiSelect", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
