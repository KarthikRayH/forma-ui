import { Slider } from "./Slider"
import Example from "../../../../examples/recipes/Slider"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/Slider",
 component:Slider,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Adjust a value using arrow keys or touch."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Slider", Example, "variants")}
export const States={render:()=>matrix("Slider", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
