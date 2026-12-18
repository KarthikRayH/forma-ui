import { VirtualList } from "./VirtualList"
import Example from "../../../../examples/recipes/VirtualList"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Data display/VirtualList",
 component:VirtualList,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Window fixed-height rows with overscan for smooth scrolling."}}}
}
export const Default={}
export const Variants={render:()=>matrix("VirtualList", Example, "variants")}
export const States={render:()=>matrix("VirtualList", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
