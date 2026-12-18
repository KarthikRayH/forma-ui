import { Accordion } from "./Accordion"
import Example from "../../../../examples/recipes/Accordion"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Layout/Accordion",
 component:Accordion,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Organize sections that expand with keyboard or pointer input."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Accordion", Example, "variants")}
export const States={render:()=>matrix("Accordion", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
