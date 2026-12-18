import { Breadcrumbs } from "./Breadcrumbs"
import Example from "../../../../examples/recipes/Breadcrumbs"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Navigation/Breadcrumbs",
 component:Breadcrumbs,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Link parent locations and identify the current page."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Breadcrumbs", Example, "variants")}
export const States={render:()=>matrix("Breadcrumbs", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
