import { Link } from "./Link"
import Example from "../../../../examples/recipes/Link"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Typography/Link",
 component:Link,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render link content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Link", Example, "variants")}
export const States={render:()=>matrix("Link", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
