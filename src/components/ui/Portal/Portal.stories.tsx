import { Portal } from "./Portal"
import Example from "../../../../examples/recipes/Portal"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Utilities/Portal",
 component:Portal,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render content into the nearest provider portal."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Portal", Example, "variants")}
export const States={render:()=>matrix("Portal", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
