import { Carousel } from "./Carousel"
import Example from "../../../../examples/recipes/Carousel"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Data display/Carousel",
 component:Carousel,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Move through content manually with accessible previous and next buttons."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Carousel", Example, "variants")}
export const States={render:()=>matrix("Carousel", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
