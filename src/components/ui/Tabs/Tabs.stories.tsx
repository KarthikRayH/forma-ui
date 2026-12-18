import { Tabs } from "./Tabs"
import Example from "../../../../examples/recipes/Tabs"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Navigation/Tabs",
 component:Tabs,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Switch between related panels with arrow keys or pointer input."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Tabs", Example, "variants")}
export const States={render:()=>matrix("Tabs", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
