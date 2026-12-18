import { Tag } from "./Tag"
import Example from "../../../../examples/recipes/Tag"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Data display/Tag",
 component:Tag,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Display a removable selection."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Tag", Example, "variants")}
export const States={render:()=>matrix("Tag", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
