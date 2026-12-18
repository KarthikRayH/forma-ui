import { Rating } from "./Rating"
import Example from "../../../../examples/recipes/Rating"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/Rating",
 component:Rating,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Rate using a keyboard-accessible radio group."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Rating", Example, "variants")}
export const States={render:()=>matrix("Rating", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
