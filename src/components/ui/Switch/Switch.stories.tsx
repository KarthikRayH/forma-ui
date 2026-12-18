import { Switch } from "./Switch"
import Example from "../../../../examples/recipes/Switch"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/Switch",
 component:Switch,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Turn a binary setting on or off."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Switch", Example, "variants")}
export const States={render:()=>matrix("Switch", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
