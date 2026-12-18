import { List } from "./List"
import Example from "../../../../examples/recipes/List"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Typography/List",
 component:List,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render list content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("List", Example, "variants")}
export const States={render:()=>matrix("List", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
