import { Banner } from "./Banner"
import Example from "../../../../examples/recipes/Banner"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Feedback/Banner",
 component:Banner,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Present a dismissible announcement."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Banner", Example, "variants")}
export const States={render:()=>matrix("Banner", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
