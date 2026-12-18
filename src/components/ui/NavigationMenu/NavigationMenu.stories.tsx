import { NavigationMenu } from "./NavigationMenu"
import Example from "../../../../examples/recipes/NavigationMenu"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Navigation/NavigationMenu",
 component:NavigationMenu,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Navigate between destinations using labeled links."}}}
}
export const Default={}
export const Variants={render:()=>matrix("NavigationMenu", Example, "variants")}
export const States={render:()=>matrix("NavigationMenu", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
