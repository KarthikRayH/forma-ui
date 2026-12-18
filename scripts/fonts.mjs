import { mkdirSync, copyFileSync, readFileSync, appendFileSync } from "node:fs";
mkdirSync("dist/fonts", { recursive: true });
for (const family of ["inter", "figtree", "roboto"]) {
  const dir = "node_modules/@fontsource-variable/" + family;
  const file = family + "-latin-wght-normal.woff2";
  copyFileSync(dir + "/files/" + file, "dist/fonts/" + file);
  copyFileSync(dir + "/LICENSE", "dist/fonts/" + family + "-LICENSE.txt");
  const face = readFileSync(dir + "/index.css", "utf8")
    .split("@font-face")
    .find((css) => css.includes("/" + file));
  if (!face) throw new Error("Latin font missing for " + family);
  appendFileSync(
    "dist/styles.css",
    "\n@font-face" + face.split("}")[0].replace("./files/", "./fonts/") + "}\n",
  );
}
