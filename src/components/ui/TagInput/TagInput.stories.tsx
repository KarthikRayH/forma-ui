import { TagInput } from "./TagInput"
import Example from "../../../../examples/recipes/TagInput"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/TagInput",
 component:TagInput,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Add unique tags with Enter or comma and remove them individually."}}}
}
export const Default={}
export const Variants={render:()=>matrix("TagInput", Example, "variants")}
export const States={render:()=>matrix("TagInput", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
