import { SortableList } from "./SortableList"
import Example from "../../../../examples/recipes/SortableList"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Utilities/SortableList",
 component:SortableList,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Reorder labeled items with drag handles, keyboard controls or move buttons."}}}
}
export const Default={}
export const Variants={render:()=>matrix("SortableList", Example, "variants")}
export const States={render:()=>matrix("SortableList", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
