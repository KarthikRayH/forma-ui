import { ResizablePanels } from "./ResizablePanels"
import Example from "../../../../examples/recipes/ResizablePanels"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Utilities/ResizablePanels",
 component:ResizablePanels,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Resize a set of panels with pointer or keyboard handles."}}}
}
export const Default={}
export const Variants={render:()=>matrix("ResizablePanels", Example, "variants")}
export const States={render:()=>matrix("ResizablePanels", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
