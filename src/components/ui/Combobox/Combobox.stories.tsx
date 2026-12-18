import { Combobox } from "./Combobox"
import Example from "../../../../examples/recipes/Combobox"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/Combobox",
 component:Combobox,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Suggest matching entries and allow free text."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Combobox", Example, "variants")}
export const States={render:()=>matrix("Combobox", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
