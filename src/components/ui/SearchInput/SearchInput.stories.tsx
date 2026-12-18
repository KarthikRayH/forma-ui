import { SearchInput } from "./SearchInput"
import Example from "../../../../examples/recipes/SearchInput"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Forms/SearchInput",
 component:SearchInput,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Collect search input with native form and keyboard support."}}}
}
export const Default={}
export const Variants={render:()=>matrix("SearchInput", Example, "variants")}
export const States={render:()=>matrix("SearchInput", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
