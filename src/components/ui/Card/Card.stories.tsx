import { Card } from "./Card"
import Example from "../../../../examples/recipes/Card"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Layout/Card",
 component:Card,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render card content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Card", Example, "variants")}
export const States={render:()=>matrix("Card", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
