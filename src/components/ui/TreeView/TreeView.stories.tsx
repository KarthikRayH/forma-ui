import { TreeView } from "./TreeView"
import Example from "../../../../examples/recipes/TreeView"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Data display/TreeView",
 component:TreeView,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Navigate expandable nodes with arrow keys, Home, End and Enter."}}}
}
export const Default={}
export const Variants={render:()=>matrix("TreeView", Example, "variants")}
export const States={render:()=>matrix("TreeView", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
