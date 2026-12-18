import { DataGrid } from "./DataGrid"
import Example from "../../../../examples/recipes/DataGrid"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Data display/DataGrid",
 component:DataGrid,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Explore records with filtering, selection and a sticky header enabled."}}}
}
export const Default={}
export const Variants={render:()=>matrix("DataGrid", Example, "variants")}
export const States={render:()=>matrix("DataGrid", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
