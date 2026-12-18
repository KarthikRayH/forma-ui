import { SplitPane } from "./SplitPane"
import Example from "../../../../examples/recipes/SplitPane"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Layout/SplitPane",
 component:SplitPane,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Divide content into two resizable regions."}}}
}
export const Default={}
export const Variants={render:()=>matrix("SplitPane", Example, "variants")}
export const States={render:()=>matrix("SplitPane", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
