import { Avatar } from "./Avatar"
import Example from "../../../../examples/recipes/Avatar"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Data display/Avatar",
 component:Avatar,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Show a portrait with a fallback when the image is unavailable."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Avatar", Example, "variants")}
export const States={render:()=>matrix("Avatar", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
