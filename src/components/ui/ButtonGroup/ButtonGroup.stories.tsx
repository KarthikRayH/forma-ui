import { ButtonGroup } from "./ButtonGroup"
import Example from "../../../../examples/recipes/ButtonGroup"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Actions/ButtonGroup",
 component:ButtonGroup,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Render button group content with inherited theme tokens."}}}
}
export const Default={}
export const Variants={render:()=>matrix("ButtonGroup", Example, "variants")}
export const States={render:()=>matrix("ButtonGroup", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
