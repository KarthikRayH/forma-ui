import { request } from "./client";
import { createRoot } from "react-dom/client";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  lazy,
  Suspense,
  type ComponentType,
} from "react";
import {
  LayoutGrid,
  Bookmark,
  MousePointer2,
  TextCursorInput,
  PanelsTopLeft,
  Compass,
  ChartNoAxesColumn,
  MessageSquareText,
  Layers,
  Type,
  Box,
  Search,
  Sun,
  Moon,
  Contrast,
  Terminal,
  Check,
  ArrowLeft,
  SlidersHorizontal,
  Grid2X2,
  List,
  ChevronDown,
  Menu as MenuIcon,
  CodeXml,
  X,
  PanelLeft,
  Download,
  Blend,
  Orbit,
  SwatchBook,
  ChevronRight,
  Monitor,
  Smartphone,
} from "lucide-react";
import {
  Button,
  ThemeProvider,
  Dialog,
  Drawer,
  DropdownMenu,
  CopyButton,
  CodeBlock,
  SkipLink,
  Switch,
  EmptyState,
  Spinner,
  ToastProvider,
  Tooltip,
  type Mode,
  type Tokens,
} from "../src";
import type { Preferences, Project } from "./api";
import catalog from "./catalog.json";
import { presets } from "./presets";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/figtree/index.css";
import "@fontsource-variable/roboto/index.css";
import "../src/styles/index.css";
import "./site.css";
import logo from "./assets/forma.svg";
import { Examples, ProjectForm } from "./Examples";

const recipes = import.meta.glob<{
  default: ComponentType<{ args?: Record<string, unknown> }>;
}>("./recipes/*.tsx");
const code = import.meta.glob<string>("./recipes/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
});
const views = Object.fromEntries(
  catalog.map((c) => [c.name, lazy(recipes["./recipes/" + c.name + ".tsx"])]),
);
const featured = [
  "Button",
  "Card",
  "Switch",
  "AvatarGroup",
  "Chart",
  "Badge",
  "Input",
  "Slider",
  "ButtonGroup",
  "Tabs",
  "FileUpload",
  "Progress",
  "Select",
  "Rating",
  "Alert",
  "OTPInput",
  "Accordion",
  "Tooltip",
  "Checkbox",
  "Dialog",
  "ToggleGroup",
  "Calendar",
  "PasswordInput",
  "TagInput",
  "Table",
  "Avatar",
  "Carousel",
  "ToggleButton",
  "Tag",
  "Stat",
  "TreeView",
  "Timeline",
];
const categories = {
  Actions: MousePointer2,
  Forms: TextCursorInput,
  Layout: PanelsTopLeft,
  Navigation: Compass,
  "Data display": ChartNoAxesColumn,
  Feedback: MessageSquareText,
  Overlays: Layers,
  Typography: Type,
  Utilities: Box,
};
const presetNames = {
  mixed: "Mixed",
  astryx: "Astryx",
  "21st": "21st.dev",
  pro: "UI UX Pro Max",
};
const modeIcons = { light: Sun, dark: Moon, contrast: Contrast };
const modeNames = { light: "Light", dark: "Dark", contrast: "High contrast" };
const accents = {
  default: ["#6243e9", "#bfacff"],
  green: ["#047554", "#5eeac3"],
  pink: ["#b32968", "#ff99cd"],
  orange: ["#b24413", "#ffb482"],
};
const initial: Preferences = {
  preset: "mixed",
  view: "grid",
  mode: "light",
  accent: "default",
  saved: [],
  rtl: false,
};
type Item = (typeof catalog)[number];

type Patch = (settings: Partial<Preferences>) => void;
const readHash = () => {
  const section = location.hash.slice(1);
  return (
    Object.keys(categories).find((k) => encodeURIComponent(k) === section) ??
    (section || "components")
  );
};
const projectPath = "npm install ./forma-kit-ui-1.0.0.tgz";
const providerCode = (
  p: Preferences,
) => `import { ThemeProvider, Button } from "@forma-kit/ui"
import "@forma-kit/ui/styles.css"

export default function App() {
  return (
    <ThemeProvider preset="${p.preset}" mode="${p.mode}"${p.rtl ? ' dir="rtl"' : ""}${p.accent === "default" ? "" : ' tokens={{ "--fu-primary": "' + accents[p.accent][p.mode === "dark" ? 1 : 0] + '" }}'}>
      <Button>Get started</Button>
    </ThemeProvider>
  )
}`;
function snippet(item: Item) {
  return code["./recipes/" + item.name + ".tsx"]
    .replace(/function Example\([^)]*\)/, "function Example()")
    .replace(/\s*\{\.\.\.args\}/g, "")
    .replace("../../src/index", "@forma-kit/ui")
    .replaceAll("../assets/", "./");
}
function Styles({ prefs, update }: { prefs: Preferences; update: Patch }) {
  return (
    <div className="styles" role="group" aria-label="Design style">
      {presets.map((p) => (
        <button
          key={p}
          aria-pressed={prefs.preset === p}
          onClick={() => update({ preset: p })}
        >
          {p === "mixed" ? (
            <Blend size={17} className="blend" />
          ) : p === "astryx" ? (
            <svg viewBox="0 0 24 24" width={17} height={17} aria-hidden>
              {Array.from({ length: 6 }, (_, i) => (
                <path
                  key={i}
                  d="M12 1V23"
                  strokeWidth={2.8}
                  stroke="var(--a-blue)"
                  transform={"rotate(" + i * 30 + " 12 12)"}
                />
              ))}
            </svg>
          ) : p === "pro" ? (
            <Orbit size={17} className="pro-icon" />
          ) : (
            <span className="twenty" aria-hidden>21</span>
          )}
          {presetNames[p]}
        </button>
      ))}
    </div>
  );
}
function Demo({
  item,
  thumbnail = false,
  args,
}: {
  item: Item;
  thumbnail?: boolean;
  args?: Record<string, unknown>;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [mounted, set] = useState(!thumbnail);
  useEffect(() => {
    if (!host.current || mounted) return;
    if (!window.IntersectionObserver) {
      set(true);
      return;
    }
    const watch = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          set(true);
          watch.disconnect();
        }
      },
      { rootMargin: "350px" },
    );
    watch.observe(host.current);
    return () => watch.disconnect();
  }, [mounted]);
  const View = views[item.name];
  return (
    <div ref={host} className={"demo demo-" + item.name}>
      {mounted && (
        <Suspense fallback={<Spinner />}>
          <View args={args} />
        </Suspense>
      )}
    </div>
  );
}
function Detail({
  item,
  source,
  prefs,
  update,
  close,
  setProjects,
}: {
  setProjects: (p: Project[]) => void;
  item: Item;
  source: boolean;
  prefs: Preferences;
  update: Patch;
  close: () => void;
}) {
  const [showCode, setCode] = useState(source);
  const [narrow, setNarrow] = useState(false);
  const [create, creating] = useState(false);
  const [action, announce] = useState("");
  const sample = snippet(item);
  const args =
    item.name === "Button" || item.name === "FAB"
      ? { onClick: () => creating(true) }
      : item.name === "IconButton"
        ? {
            onClick: () => {
              const link = document.createElement("a");
              link.href = "/api/library";
              link.download = "";
              link.click();
            },
          }
        : undefined;
  return (
    <Dialog
      className="detail"
      open
      onOpenChange={(v) => {
        if (!v) close();
      }}
      title={item.title}
      description={item.description}
    >
      <Styles prefs={prefs} update={update} />
      <div className="demo-tools">
        <div className="pair">
          {[false, true].map((v, i) => (
            <button
              key={i}
              aria-pressed={showCode === v}
              onClick={() => setCode(v)}
            >
              {v ? <CodeXml /> : <PanelLeft />}
              {v ? "Code" : "Preview"}
            </button>
          ))}
        </div>
        {!showCode && (
          <div className="pair">
            {[Monitor, Smartphone].map((I, i) => (
              <button
                key={i}
                aria-label={i ? "Mobile preview" : "Full width"}
                aria-pressed={narrow === !!i}
                onClick={() => setNarrow(!!i)}
              >
                <I />
              </button>
            ))}
          </div>
        )}
      </div>
      {showCode ? (
        <CodeBlock dir="ltr" className="sample">
          {sample}
        </CodeBlock>
      ) : (
        <div className={"stage expanded" + (narrow ? " narrow" : "")}>
          <div
            className="preview-body"
            onClickCapture={(e) => {
              const el =
                e.target instanceof Element
                  ? e.target.closest("button,[role=menuitem],[cmdk-item]")
                  : null;
              if (
                el &&
                [
                  "ButtonGroup",
                  "DropdownMenu",
                  "Menu",
                  "Menubar",
                  "SplitButton",
                  "CommandPalette",
                  "ContextMenu",
                  "AlertDialog",
                  "Stack",
                  "VStack",
                  "Header",
                ].includes(item.name)
              ) {
                const label = el.textContent?.trim();
                if (label) announce("Selected “" + label + "”");
              }
            }}
          >
            <Demo item={item} args={args} />
          </div>
          <Dialog title="New project" open={create} onOpenChange={creating}>
            {create && (
              <ProjectForm
                item={null}
                done={(projects) => {
                  setProjects(projects);
                  creating(false);
                  announce("Project created");
                }}
              />
            )}
          </Dialog>
        </div>
      )}
      <div className="demo-tools">
        <span role="status">
          {action ||
            (sample.includes("assets") || /\.(webp|jpg)/.test(sample)
              ? "Supply your own local images."
              : "React · TypeScript")}
        </span>
        <CopyButton text={sample}>Copy code</CopyButton>
      </div>
    </Dialog>
  );
}
function Install({ prefs }: { prefs: Preferences }) {
  return (
    <div className="install-body">
      <p>
        Download the package and place it in your React project’s root folder.
      </p>
      <Button asChild>
        <a href="/api/library" download>
          <Download size={17} />
          Download package
        </a>
      </Button>
      <h3>1. Install the local package</h3>
      <div className="snippet">
        <CodeBlock dir="ltr">{projectPath}</CodeBlock>
        <CopyButton text={projectPath} />
      </div>
      <h3>2. Wrap your app</h3>
      <div className="snippet">
        <CodeBlock dir="ltr">{providerCode(prefs)}</CodeBlock>
        <CopyButton text={providerCode(prefs)} />
      </div>
    </div>
  );
}
function App() {
  const [prefs, setPrefs] = useState(initial),
    [projects, setProjects] = useState<Project[]>([]),
    [ready, setReady] = useState(false),
    [issue, error] = useState("");
  const [route, go] = useState(readHash),
    [query, search] = useState(""),
    [sort, order] = useState("Featured"),
    [mobile, menu] = useState(false),
    [install, setInstall] = useState(false),
    [settings, configure] = useState(false);
  const [detail, inspect] = useState<{ item: Item; source: boolean } | null>(
    null,
  );
  const searchBox = useRef<HTMLInputElement>(null),
    last = useRef<HTMLElement | null>(null);
  const queue = useRef(Promise.resolve()),
    current = useRef(initial),
    stored = useRef(initial);
  useEffect(() => {
    request("state")
      .then((s) => {
        stored.current = current.current = s.preferences;
        setPrefs(s.preferences);
        setProjects(s.projects);
        setReady(true);
      })
      .catch(() =>
        error("Local server unavailable. Run npm run dev and reload."),
      );
  }, []);
  function update(patch: Partial<Preferences>) {
    const next = { ...current.current, ...patch };
    current.current = next;
    setPrefs(next);
    queue.current = queue.current.then(async () => {
      try {
        await request("preferences", next);
        stored.current = next;
        error("");
      } catch {
        if (current.current === next) {
          setPrefs(stored.current);
          current.current = stored.current;
          error("Changes could not be saved. Please try again.");
        }
      }
    });
  }
  function reset() {
    search("");
    menu(false);
    inspect(null);
    window.scrollTo(0, 0);
  }
  function find() {
    if (route !== "components") {
      history.pushState(null, "", "#components");
      go("components");
    }
    reset();
    searchBox.current?.focus();
  }
  useEffect(() => {
    function changed() {
      go(readHash());
      reset();
    }
    function keyboard(e: KeyboardEvent) {
      if (
        (e.metaKey || e.ctrlKey) &&
        e.key.toLowerCase() === "k" &&
        !document.querySelector("[role=dialog]")
      ) {
        e.preventDefault();
        find();
      }
    }
    window.addEventListener("hashchange", changed);
    window.addEventListener("keydown", keyboard);
    return () => {
      window.removeEventListener("hashchange", changed);
      window.removeEventListener("keydown", keyboard);
    };
  });
  const saved = route === "saved",
    group = Object.keys(categories).find((k) => k === route),
    library = !["docs", "examples"].includes(route);
  const { mode, preset, view } = prefs;
  const Day = modeIcons[mode];
  const tokens: Tokens =
    prefs.accent === "default"
      ? {}
      : { "--fu-primary": accents[prefs.accent][mode === "dark" ? 1 : 0] };
  const matches = useMemo(
    () =>
      catalog
        .filter(
          (i) =>
            (!group || i.group === group) &&
            (!saved || prefs.saved.includes(i.name)) &&
            [i.name, i.title, i.group]
              .join(" ")
              .toLowerCase()
              .includes(query.trim().toLowerCase()),
        )
        .sort((a, b) => {
          const rank = (n: string) =>
            featured.includes(n) ? featured.indexOf(n) : 999;
          return (
            (sort === "Featured" ? rank(a.name) - rank(b.name) : 0) ||
            a.title.localeCompare(b.title) * (sort === "Z – A" ? -1 : 1)
          );
        }),
    [query, sort, saved, group, prefs.saved],
  );
  const links = (
    <nav aria-label="Main" className="primary-nav">
      {["components", "examples", "docs"].map((r) => (
        <a
          key={r}
          href={"#" + r}
          onClick={reset}
          aria-current={
            (r === "components" ? library : route === r) ? "page" : undefined
          }
        >
          {r === "docs" ? "Docs" : r[0].toUpperCase() + r.slice(1)}
        </a>
      ))}
    </nav>
  );
  const nav = (
    <>
      <nav aria-label="Library" className="side-links">
        <a
          href="#components"
          onClick={reset}
          aria-current={library && !saved && !group ? "page" : undefined}
        >
          <LayoutGrid />
          All components<span>{catalog.length}</span>
        </a>
        <a
          href="#saved"
          onClick={reset}
          aria-current={saved ? "page" : undefined}
        >
          <Bookmark />
          Saved<span>{prefs.saved.length}</span>
        </a>
        <div className="rule" />
        <h2>Categories</h2>
        {Object.entries(categories).map(([key, I]) => (
          <a
            key={key}
            href={"#" + key}
            aria-current={route === key ? "page" : undefined}
            onClick={reset}
          >
            <I />
            {key}
            <span>{catalog.filter((i) => i.group === key).length}</span>
          </a>
        ))}
      </nav>
      <div className="side-end">
        <button
          onClick={() => {
            menu(false);
            configure(true);
          }}
        >
          <SlidersHorizontal />
          Customize theme
          <ChevronRight size={15} />
        </button>
      </div>
    </>
  );
  function open(item: Item, source = false) {
    last.current = document.activeElement as HTMLElement;
    inspect({ item, source });
  }
  const title = group || (saved ? "Saved" : "All components");
  if (!ready) return <div className="startup">{issue || <Spinner />}</div>;
  return (
    <ThemeProvider
      preset={preset}
      mode={mode}
      dir={prefs.rtl ? "rtl" : "ltr"}
      tokens={tokens}
      className="app"
    >
      <ToastProvider>
        <SkipLink>Skip to content</SkipLink>
        <header className="top">
          <button
            aria-label="Open navigation"
            className="mobile-menu bare"
            onClick={() => menu(true)}
          >
            <MenuIcon />
          </button>
          <a href="#components" className="brand" onClick={reset}>
            <img width="32" height="32" src={logo} alt="" /> Forma UI
          </a>
          {links}
          <div className="global-search">
            <Search size={17} />
            <input
              ref={searchBox}
              aria-label="Search components"
              value={query}
              onFocus={() => {
                if (!library) find();
              }}
              onChange={(e) => {
                search(e.target.value);
                window.scrollTo(0, 0);
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  search("");
                  e.currentTarget.blur();
                }
                if (e.key === "Enter" && matches[0]) open(matches[0]);
              }}
              placeholder="Search components…"
            />
            {query ? (
              <button aria-label="Clear search" onClick={() => search("")}>
                <X size={16} />
              </button>
            ) : (
              <kbd>⌘ K</kbd>
            )}
          </div>
          <DropdownMenu
            trigger={
              <button className="bare appearance" aria-label="Appearance">
                <Day />
              </button>
            }
            items={(Object.keys(modeNames) as Mode[]).map((m) => ({
              label: modeNames[m],
              icon: mode === m ? <Check size={16} /> : null,
              onSelect: () => update({ mode: m }),
            }))}
          />
          <button className="install" onClick={() => setInstall(true)}>
            <Terminal size={17} />
            Install
          </button>
        </header>
        {issue && (
          <p className="issue" role="alert">
            {issue}
          </p>
        )}
        <Drawer
          side="start"
          open={mobile}
          onOpenChange={menu}
          className="mobile-drawer"
          title="Forma UI"
        >
          {links}
          {nav}
        </Drawer>
        <Dialog
          open={install}
          onOpenChange={setInstall}
          title="Install Forma UI"
          className="install-modal"
        >
          <Install prefs={prefs} />
        </Dialog>
        <Drawer
          open={settings}
          onOpenChange={configure}
          title="Customize theme"
          description="Settings apply to all previews and your setup code."
        >
          <Styles prefs={prefs} update={update} />
          <h3>Accent color</h3>
          <div className="swatches">
            {(Object.keys(accents) as Preferences["accent"][]).map((a) => (
              <button
                key={a}
                onClick={() => update({ accent: a })}
                aria-pressed={a === prefs.accent}
                aria-label={a}
                title={a}
                style={{
                  background: a === "default" ? "var(--brand)" : accents[a][0],
                }}
              >
                {a === prefs.accent && <Check />}
              </button>
            ))}
          </div>
          <label className="fu-choice">
            <Switch
              checked={prefs.rtl}
              onCheckedChange={(rtl) => update({ rtl })}
            />
            Right to left
          </label>
          <CopyButton text={providerCode(prefs)}>Copy setup</CopyButton>
          <Button
            variant="ghost"
            onClick={() =>
              update({ ...initial, view: prefs.view, saved: prefs.saved })
            }
          >
            Reset theme
          </Button>
        </Drawer>
        {detail && (
          <Detail
            {...detail}
            setProjects={setProjects}
            prefs={prefs}
            update={update}
            close={() => {
              inspect(null);
              requestAnimationFrame(() => last.current?.focus());
            }}
          />
        )}
        {library && <aside className="rail">{nav}</aside>}
        <main
          id="main"
          tabIndex={-1}
          className={library ? "library" : "content"}
        >
          {library ? (
            <>
              <div className="heading">
                <h1>{query ? "Search results" : title}</h1>
                <span className="count" aria-live="polite">
                  {matches.length}
                </span>
              </div>
              <p className="intro">
                {saved
                  ? "Your bookmarked components, ready to reuse."
                  : group
                    ? "Explore " +
                      group.toLowerCase() +
                      " components in four design styles."
                    : "Browse, customize, and copy components for your React projects."}
              </p>
              <div className="toolbar">
                <Styles prefs={prefs} update={update} />
                <div className="organize">
                  <DropdownMenu
                    trigger={
                      <button className="sort">
                        {sort}
                        <ChevronDown size={15} />
                      </button>
                    }
                    items={["Featured", "A – Z", "Z – A"].map((s) => ({
                      label: s,
                      onSelect: () => order(s),
                    }))}
                  />
                  <div className="pair">
                    {[Grid2X2, List].map((I, i) => (
                      <button
                        key={i}
                        aria-label={i ? "List view" : "Grid view"}
                        aria-pressed={i ? view === "list" : view === "grid"}
                        onClick={() => update({ view: i ? "list" : "grid" })}
                      >
                        <I />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              {matches.length ? (
                <div className={"catalog " + view}>
                  {matches.map((item) => {
                    const marked = prefs.saved.includes(item.name);
                    return (
                      <article key={item.name} className="tile">
                        {view === "grid" && (
                          <div className="stage">
                            <div
                              aria-hidden="true"
                              className="thumb"
                              ref={(el) => {
                                if (el) el.inert = true;
                              }}
                            >
                              <Demo item={item} thumbnail />
                            </div>
                          </div>
                        )}
                        <div className="caption">
                          <h2>
                            <button onClick={() => open(item)}>
                              {item.title}
                            </button>
                          </h2>
                          {view === "list" && <span>{item.group}</span>}
                          <div className="tools">
                            {[
                              {
                                label: "View code for " + item.title,
                                I: CodeXml,
                                action: () => open(item, true),
                              },
                              {
                                label:
                                  (marked ? "Unsave " : "Save ") + item.title,
                                I: Bookmark,
                                action: () =>
                                  update({
                                    saved: marked
                                      ? prefs.saved.filter(
                                          (n) => n !== item.name,
                                        )
                                      : [...prefs.saved, item.name],
                                  }),
                              },
                            ].map(({ I, label, action }, i) => (
                              <Tooltip
                                key={i}
                                trigger={
                                  <button
                                    className="bare"
                                    aria-label={label}
                                    aria-pressed={i ? marked : undefined}
                                    onClick={action}
                                  >
                                    <I
                                      fill={
                                        i && marked ? "currentColor" : "none"
                                      }
                                    />
                                  </button>
                                }
                              >
                                {i
                                  ? marked
                                    ? "Remove bookmark"
                                    : "Save"
                                  : "View code"}
                              </Tooltip>
                            ))}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <EmptyState className="no-results">
                  {query ? <Search /> : <Bookmark />}
                  <h2>
                    {query ? "No components found" : "No saved components yet"}
                  </h2>
                  <Button
                    variant="outline"
                    onClick={() => {
                      location.hash = "components";
                      reset();
                    }}
                  >
                    Browse all components
                  </Button>
                </EmptyState>
              )}
            </>
          ) : route === "docs" ? (
            <div className="docs">
              <a href="#components">
                <ArrowLeft size={15} />
                Components
              </a>
              <h1>Get started</h1>
              <Install prefs={prefs} />
              <h2>Choose a design style</h2>
              <Styles prefs={prefs} update={update} />
              <p>
                Use the same props across all four styles. Override CSS tokens
                in your theme provider to match your brand.
              </p>
              <button className="sort" onClick={() => configure(true)}>
                <SwatchBook size={16} /> Customize theme
              </button>
            </div>
          ) : (
            <Examples projects={projects} setProjects={setProjects} />
          )}
        </main>
      </ToastProvider>
    </ThemeProvider>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
