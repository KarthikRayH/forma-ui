import { InfiniteScroll } from "./InfiniteScroll"
import Example from "../../../../examples/recipes/InfiniteScroll"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/Utilities/InfiniteScroll",
 component:InfiniteScroll,
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:"Load additional results when the sentinel appears or the user requests more."}}}
}
export const Default={}
export const Variants={render:()=>matrix("InfiniteScroll", Example, "variants")}
export const States={render:()=>matrix("InfiniteScroll", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
