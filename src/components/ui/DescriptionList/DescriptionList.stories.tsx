import { DescriptionList } from "./DescriptionList"
import Example from "../../../../examples/recipes/DescriptionList"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Data display/DescriptionList",
 component:DescriptionList,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Pair term labels with corresponding values."}}}
}
export const Default={}
export const Variants={render:()=>matrix("DescriptionList", Example, "variants")}
export const States={render:()=>matrix("DescriptionList", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
