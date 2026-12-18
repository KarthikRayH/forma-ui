import { Button } from "./Button"
import Example from "../../../../examples/recipes/Button"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Actions/Button",
 component:Button,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Trigger an action. Use loading to block duplicate requests."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Button", Example, "variants")}
export const States={render:()=>matrix("Button", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
