# Implementation decisions

- npm, React 18.3 and strict ESM TypeScript support local tarball installation. Vite serves the demo. Tailwind compiles prefixed utilities once. No preflight or consumer Tailwind setup is required.
- Astryx Neutral informs the Figtree type, grayscale, stacked layout and role-based tokens. Its React 19 runtime is incompatible with the requested React 18 baseline. The supplied LayoutSidebarLayout template and Neutral specification guide an independent implementation. The downloaded CLI source lacked commander.
- UI UX Pro Max recommended Swiss minimalism, Roboto and indigo for developer tools. The 21st preset combines layered controls with restrained blue highlights. Mixed uses the shared layout, violet and subtle elevation. These are interpretations. Each component shares behavior between presets.
- Radix supplies accessible primitives and FocusScope. cmdk supplies command navigation, DayPicker handles calendar semantics, react-resizable-panels handles splitters, dnd-kit handles sorting, Tiptap handles editing and react-markdown provides safe Markdown defaults. Lucide supplies icons. clsx and tailwind-merge compose classes. The resolver connects Zod and React Hook Form.
- Fontsource provides local demo fonts. Playwright Core drives installed Chrome. ESLint, PostCSS, Prettier, jsdom, Vite and V8 coverage support the build and test workflow.

## Catalog and examples

- The workspace was empty. The source component, its barrel, story and MDX usage guide share a folder. The four presets use a shared component implementation to avoid diverging fixes. Each has an independent stylesheet.
- The project dashboard and catalog use Vite middleware with Node SQLite. This runs on loopback for a single local user. A shared deployment would need its own authenticated API and per-user data. The example server is excluded from the package.
- DataGrid composes the semantic Table. The virtualized window assumes fixed heights. Browser-native input types and editable datalists retain platform keyboard support and picker behavior. The controls in the demo use English labels. RTL changes layout direction.
- The archive bundles Latin fonts under the SIL Open Font License with a separate notice for each family. The font fallback stack supports scripts outside those subsets.
- Individual previews show the real example in a dialog. The gallery uses non-interactive thumbnails to keep keyboard navigation manageable. Project changes are persisted in the example dashboard. Other illustrative menu actions show a selection or delegate to application callbacks.

## 21st references

The [dashboard sidebar](https://21st.dev/@arunjdass/components/dashboard-sidebar) informed grouped navigation and counts. [Flexnative Tabs](https://21st.dev/@felipemenezes098/components/flexnative-tabs) informed preview and code switching. The daily component code allowance covered those two. The following patterns were reviewed visually.

- [Account settings](https://21st.dev/@cnippet-dev/components/v-fieldset-7) and [creator dashboard](https://21st.dev/@aashirzayd/components/creator-dashboard) informed the form and summary cards.
- [Command menu](https://21st.dev/@pmalay694/components/command-menu) and [documentation link card](https://21st.dev/@cnippet-dev/components/v-card-15) informed component discovery and setup.
- [Avatar group](https://21st.dev/@preetsuthar17/components/avatar-group), [payment card](https://21st.dev/@ncdai/components/chanhdai-payment-card), [notification switches](https://21st.dev/@emiralbayrak038/components/settings-switches) and [area chart](https://21st.dev/@SubframeApp/components/area-chart) informed the catalog samples.
