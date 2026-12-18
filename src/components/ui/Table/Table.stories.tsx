import { Table } from "./Table"
import Example from "../../../../examples/recipes/Table"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Data display/Table",
 component:Table,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Filter and sort keyed records with optional selection, pagination and fixed-height virtualization."}}}
}
export const Default={}
export const Variants={render:()=>matrix("Table", Example, "variants")}
export const States={render:()=>matrix("Table", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
