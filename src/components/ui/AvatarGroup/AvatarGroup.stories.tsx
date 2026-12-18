import { AvatarGroup } from "./AvatarGroup"
import Example from "../../../../examples/recipes/AvatarGroup"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Data display/AvatarGroup",
 component:AvatarGroup,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render avatar group content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("AvatarGroup", Example, "variants")}
export const States={render:()=>matrix("AvatarGroup", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
