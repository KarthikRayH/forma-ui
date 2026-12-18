import { readFileSync, writeFileSync } from "node:fs";
const guidance = {
  Actions: [
    "Use a verb that describes the outcome.",
    "Use an icon alone without an accessible name.",
  ],
  Typography: [
    "Respect the hierarchy of the surrounding page.",
    "Use size alone to convey document structure.",
  ],
  Forms: [
    "Associate a visible label with the input and connect validation feedback.",
    "Rely on a placeholder as the only label.",
  ],
  Layout: [
    "Check nested content at narrow widths.",
    "Set fixed widths that force page scrolling.",
  ],
  Navigation: [
    "Indicate the current destination in text or with ARIA.",
    "Require a pointer to reach any destination.",
  ],
  Feedback: [
    "Describe the outcome and any available next step.",
    "Convey status by color alone.",
  ],
  Overlays: [
    "Choose a focusable trigger with a clear name.",
    "Put essential information only behind hover.",
  ],
  "Data display": [
    "Provide meaningful labels and a useful empty state.",
    "Convey values through color alone.",
  ],
  Utilities: [
    "Check focus and keyboard behavior in the surrounding interface.",
    "Assume motion or drag gestures are always available.",
  ],
};
const catalog = JSON.parse(readFileSync("examples/catalog.json"));
for (const { name, description, group } of catalog) {
  const file = "src/components/ui/" + name + "/" + name;
  const [yes, no] = guidance[group];
  writeFileSync(
    file + ".stories.tsx",
    `import { ${name} } from "./${name}"
import Example from "../../../../examples/recipes/${name}"
import { matrix } from "../../../../.storybook/matrix"
export default {
 title:"Components/${group}/${name}",
 component:${name},
 render:(args:Record<string,unknown>)=><Example args={args}/>,
 parameters:{docs:{description:{component:${JSON.stringify(description)}}}}
}
export const Default={}
export const Variants={render:()=>matrix("${name}", Example, "variants")}
export const States={render:()=>matrix("${name}", Example, "states")}
export const Dark={globals:{mode:"dark"}}
export const Playground={parameters:{controls:{expanded:true}}}
`,
  );
  const sample = readFileSync("examples/recipes/" + name + ".tsx", "utf8")
    .replace(/function Example\([^)]*\)/, "function Example()")
    .replace(/\s*\{\.\.\.args\}/g, "")
    .replace("../../src/index", "@forma-kit/ui")
    .replaceAll("../assets/", "./");
  writeFileSync(
    file + ".mdx",
    `import { Meta, Canvas, Controls, Source } from '@storybook/addon-docs/blocks'
import * as Stories from './${name}.stories'

<Meta of={Stories} />

# ${name}

${description}

<Canvas of={Stories.Default} />

## Usage

<Source language="tsx" code={${JSON.stringify(sample)}} />

- **Do** — ${yes}
- **Don’t** — ${no}

## Playground

<Canvas of={Stories.Playground} />
<Controls of={Stories.Playground} />
`,
  );
}
