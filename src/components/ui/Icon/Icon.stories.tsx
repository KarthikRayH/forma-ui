import { Icon } from "./Icon"
import Example from "../../../../examples/recipes/Icon"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Data display/Icon",
 component:Icon,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render icon content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Icon", Example, "variants")}
export const States={render:()=>matrix("Icon", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
