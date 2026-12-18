import { FileUpload } from "./FileUpload"
import Example from "../../../../examples/recipes/FileUpload"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/FileUpload",
 component:FileUpload,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Drop or select files using the browser file picker."}}}
}
export const Default={}
export const Variants={render:()=>matrix("FileUpload", Example, "variants")}
export const States={render:()=>matrix("FileUpload", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
