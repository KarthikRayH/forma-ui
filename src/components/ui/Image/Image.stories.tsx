import { Image } from "./Image"
import Example from "../../../../examples/recipes/Image"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Data display/Image",
 component:Image,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Replace an unavailable image once with a fallback URL."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Image", Example, "variants")}
export const States={render:()=>matrix("Image", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
