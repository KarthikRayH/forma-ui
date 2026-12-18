import { PageShell } from "./PageShell"
import Example from "../../../../examples/recipes/PageShell"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Layout/PageShell",
 component:PageShell,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render page shell content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("PageShell", Example, "variants")}
export const States={render:()=>matrix("PageShell", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
