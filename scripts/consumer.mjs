import {
  mkdtempSync,
  writeFileSync,
  copyFileSync,
  readFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
const cwd = mkdtempSync(join(tmpdir(), "forma-consumer-"));
const run = (cmd, args) => execFileSync(cmd, args, { cwd, stdio: "inherit" });
const names = JSON.parse(readFileSync("examples/catalog.json", "utf8")).map(
  (c) => c.name,
);
copyFileSync("forma-kit-ui-1.0.0.tgz", join(cwd, "ui.tgz"));
writeFileSync(
  join(cwd, "package.json"),
  JSON.stringify({
    private: true,
    type: "module",
    dependencies: {
      react: "18.3.1",
      "react-dom": "18.3.1",
      "@types/react": "^18.3.0",
      "@types/react-dom": "^18.3.0",
      "@forma-kit/ui": "file:ui.tgz",
    },
  }),
);
run("npm", [
  "install",
  "--ignore-scripts",
  "--prefer-offline",
  "--no-audit",
  "--no-fund",
  "--fetch-retries=0",
]);
writeFileSync(
  join(cwd, "check.tsx"),
  `
import { ThemeProvider, Button } from '@forma-kit/ui'
import { Button as Direct } from '@forma-kit/ui/Button'
import '@forma-kit/ui/styles.css'
const sample=<ThemeProvider preset="mixed"><Button intent="success">Saved</Button><Direct loading>Send</Direct></ThemeProvider>
`,
);
run(process.cwd() + "/node_modules/.bin/tsc", [
  "--noEmit",
  "--strict",
  "--target",
  "ES2022",
  "--module",
  "NodeNext",
  "--jsx",
  "react-jsx",
  "--skipLibCheck",
  "check.tsx",
]);
writeFileSync(
  join(cwd, "smoke.mjs"),
  `
import * as ui from '@forma-kit/ui'
import {createElement as h} from 'react'
import {renderToString} from 'react-dom/server'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
for(const key of ${JSON.stringify(names)}){
const single=await import('@forma-kit/ui/'+key)
assert(single[key] && single[key]===ui[key],key)
}
const html=renderToString(h(ui.ThemeProvider,{preset:'21st'},h(ui.Button,null,'Works')))
assert(html.includes('Works')&&html.includes('data-fu="21st"'))
const url=new URL(import.meta.resolve('@forma-kit/ui/styles.css'))
const css=readFileSync(url,'utf8')
assert(css.includes('.fu-btn'))
for (const family of ['inter','figtree','roboto']) {
  assert(css.includes(family+'-latin-wght-normal.woff2'))
  assert(readFileSync(new URL('./fonts/'+family+'-latin-wght-normal.woff2',url)).length>5000)
}
console.log('Verified all ${names.length} public entry points, React SSR, CSS and consumer types.')
`,
);
run(process.execPath, ["smoke.mjs"]);
