import { Form } from "./Form"
import Example from "../../../../examples/recipes/Form"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/Form",
 component:Form,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Provide form context for registered fields and schema validation."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Form", Example, "variants")}
export const States={render:()=>matrix("Form", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
