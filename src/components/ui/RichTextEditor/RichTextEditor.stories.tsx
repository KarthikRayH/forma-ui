import { RichTextEditor } from "./RichTextEditor"
import Example from "../../../../examples/recipes/RichTextEditor"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Utilities/RichTextEditor",
 component:RichTextEditor,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Edit rich text with a controlled HTML value and formatting controls."}}}
}
export const Default={}
export const Variants={render:()=>matrix("RichTextEditor", Example, "variants")}
export const States={render:()=>matrix("RichTextEditor", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
