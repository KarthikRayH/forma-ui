import { Chart } from "./Chart"
import Example from "../../../../examples/recipes/Chart"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Data display/Chart",
 component:Chart,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render a responsive single series with a text alternative for every point."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Chart", Example, "variants")}
export const States={render:()=>matrix("Chart", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
