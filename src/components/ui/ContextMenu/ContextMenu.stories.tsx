import { ContextMenu } from "./ContextMenu"
import Example from "../../../../examples/recipes/ContextMenu"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Overlays/ContextMenu",
 component:ContextMenu,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Show actions on context click, long press or keyboard invocation."}}}
}
export const Default={}
export const Variants={render:()=>matrix("ContextMenu", Example, "variants")}
export const States={render:()=>matrix("ContextMenu", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
