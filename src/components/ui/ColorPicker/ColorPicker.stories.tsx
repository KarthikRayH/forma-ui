import { ColorPicker } from "./ColorPicker"
import Example from "../../../../examples/recipes/ColorPicker"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/ColorPicker",
 component:ColorPicker,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Collect color input with native form and keyboard support."}}}
}
export const Default={}
export const Variants={render:()=>matrix("ColorPicker", Example, "variants")}
export const States={render:()=>matrix("ColorPicker", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
