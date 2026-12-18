import type { Connect, Plugin } from "vite";
import { DatabaseSync } from "node:sqlite";
import { mkdirSync, existsSync, createReadStream } from "node:fs";
import { z } from "zod";
import catalog from "./catalog.json";
import { presets } from "./presets";
const preferences = z
  .object({
    preset: z.enum(presets),
    mode: z.enum(["light", "dark", "contrast"]),
    view: z.enum(["grid", "list"]),
    saved: z
      .array(z.string().refine((s) => catalog.some((i) => i.name === s)))
      .max(catalog.length),
    accent: z.enum(["default", "green", "pink", "orange"]),
    rtl: z.boolean(),
  })
  .strict();
const project = z
  .object({
    name: z.string().trim().min(1).max(60),
    status: z.enum(["Planning", "Active", "Complete"]),
  })
  .strict();
export type Preferences = z.infer<typeof preferences>;
export type Project = z.infer<typeof project> & { id: string };
export function api(db: DatabaseSync): Connect.NextHandleFunction {
  db.exec(
    "CREATE TABLE IF NOT EXISTS preferences (id INTEGER PRIMARY KEY, settings TEXT NOT NULL); CREATE TABLE IF NOT EXISTS projects (id INTEGER PRIMARY KEY, name TEXT NOT NULL, status TEXT NOT NULL)",
  );
  if (!db.prepare("SELECT id FROM preferences").get()) {
    db.prepare("INSERT INTO preferences VALUES (1,?)").run(
      JSON.stringify({
        preset: "mixed",
        mode: "light",
        view: "grid",
        saved: [],
        accent: "default",
        rtl: false,
      }),
    );
    for (const [name, status] of [
      ["Website refresh", "Active"],
      ["Mobile onboarding", "Planning"],
      ["Design tokens", "Complete"],
    ])
      db.prepare("INSERT INTO projects (name,status) VALUES (?,?)").run(
        name,
        status,
      );
  }
  const state = () => ({
    preferences: JSON.parse(
      String(
        db.prepare("SELECT settings FROM preferences WHERE id=1").get()
          ?.settings,
      ),
    ),
    projects: db
      .prepare(
        "SELECT CAST(id AS TEXT) AS id,name,status FROM projects ORDER BY id DESC",
      )
      .all(),
  });
  return async (req, res, next) => {
    const url = req.url?.split("?")[0];
    if (!url?.startsWith("/api/")) return next();
    const send = (code: number, data: unknown) => {
      res.statusCode = code;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(data));
    };
    res.setHeader("Cache-Control", "no-store");
    if (
      !/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(
        req.headers.host ?? "",
      ) ||
      (req.headers.origin &&
        req.headers.origin !== "http://" + req.headers.host &&
        req.headers.origin !== "https://" + req.headers.host)
    )
      return send(403, { error: "Local requests only" });
    try {
      if (req.method === "GET" && url === "/api/state")
        return send(200, state());
      if (req.method === "GET" && url === "/api/library") {
        const file = "./forma-kit-ui-1.0.0.tgz";
        if (!existsSync(file))
          return send(503, { error: "Run npm run package first." });
        res.setHeader("Content-Type", "application/gzip");
        res.setHeader(
          "Content-Disposition",
          'attachment; filename="forma-kit-ui-1.0.0.tgz"',
        );
        createReadStream(file).pipe(res);
        return;
      }
      if (!req.headers["content-type"]?.startsWith("application/json"))
        return send(415, { error: "JSON required" });
      let raw = "";
      req.setEncoding("utf8");
      for await (const chunk of req) {
        raw += chunk;
        if (raw.length > 16384)
          return send(413, { error: "Request too large" });
      }
      const data = JSON.parse(raw);
      if (req.method === "PUT" && url === "/api/preferences")
        db.prepare("UPDATE preferences SET settings=? WHERE id=1").run(
          JSON.stringify(preferences.parse(data)),
        );
      else if (req.method === "POST" && url === "/api/projects") {
        const p = project.parse(data);
        db.prepare("INSERT INTO projects(name,status) VALUES (?,?)").run(
          p.name,
          p.status,
        );
      } else if (req.method === "PUT" && url.match(/^\/api\/projects\/\d+$/)) {
        const p = project.parse(data);
        if (
          !db
            .prepare("UPDATE projects SET name=?,status=? WHERE id=?")
            .run(p.name, p.status, Number(url.split("/").pop())).changes
        )
          return send(404, { error: "Project missing" });
      } else return send(404, { error: "Unknown request" });
      send(200, state());
    } catch (e) {
      if (e instanceof z.ZodError || e instanceof SyntaxError)
        return send(400, { error: "Invalid input" });
      send(500, { error: "Storage unavailable" });
    }
  };
}
export function localApi(): Plugin {
  const attach = (server: { middlewares: Connect.Server }) => {
    mkdirSync(".local", { recursive: true });
    server.middlewares.use(
      api(
        new DatabaseSync(
          process.env.FORMA_TEST_DB === "memory"
            ? ":memory:"
            : ".local/forma.sqlite",
        ),
      ),
    );
  };
  return {
    name: "forma-local",
    configureServer: attach,
    configurePreviewServer: attach,
  };
}
