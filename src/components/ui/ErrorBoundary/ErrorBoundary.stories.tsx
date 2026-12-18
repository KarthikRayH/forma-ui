import { ErrorBoundary } from "./ErrorBoundary"
import Example from "../../../../examples/recipes/ErrorBoundary"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Utilities/ErrorBoundary",
 component:ErrorBoundary,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Catch rendering errors and provide a retry callback."}}}
}
export const Default={}
export const Variants={render:()=>matrix("ErrorBoundary", Example, "variants")}
export const States={render:()=>matrix("ErrorBoundary", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
