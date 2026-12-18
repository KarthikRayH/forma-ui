import { SkipLink } from "./SkipLink"
import Example from "../../../../examples/recipes/SkipLink"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Navigation/SkipLink",
 component:SkipLink,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render skip link content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("SkipLink", Example, "variants")}
export const States={render:()=>matrix("SkipLink", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
