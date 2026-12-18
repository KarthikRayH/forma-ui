import { RangeSlider } from "./RangeSlider"
import Example from "../../../../examples/recipes/RangeSlider"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/RangeSlider",
 component:RangeSlider,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Adjust two bounds using arrow keys or touch."}}}
}
export const Default={}
export const Variants={render:()=>matrix("RangeSlider", Example, "variants")}
export const States={render:()=>matrix("RangeSlider", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
