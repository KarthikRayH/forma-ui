import { DropdownMenu } from "./DropdownMenu"
import Example from "../../../../examples/recipes/DropdownMenu"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Overlays/DropdownMenu",
 component:DropdownMenu,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Offer related actions from one trigger."}}}
}
export const Default={}
export const Variants={render:()=>matrix("DropdownMenu", Example, "variants")}
export const States={render:()=>matrix("DropdownMenu", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
