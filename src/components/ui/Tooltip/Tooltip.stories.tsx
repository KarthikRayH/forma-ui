import { Tooltip } from "./Tooltip"
import Example from "../../../../examples/recipes/Tooltip"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Overlays/Tooltip",
 component:Tooltip,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Explain an existing control on focus or hover."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Tooltip", Example, "variants")}
export const States={render:()=>matrix("Tooltip", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
