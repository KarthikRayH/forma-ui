import { Pagination } from "./Pagination"
import Example from "../../../../examples/recipes/Pagination"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Navigation/Pagination",
 component:Pagination,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Navigate a one-based page range with bounded previous and next controls."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Pagination", Example, "variants")}
export const States={render:()=>matrix("Pagination", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
