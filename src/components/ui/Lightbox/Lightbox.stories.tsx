import { Lightbox } from "./Lightbox"
import Example from "../../../../examples/recipes/Lightbox"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Overlays/Lightbox",
 component:Lightbox,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Enlarge a single image in an accessible modal."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Lightbox", Example, "variants")}
export const States={render:()=>matrix("Lightbox", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
