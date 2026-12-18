# Implementation decisions

- npm, React 18.3 and strict ESM TypeScript support local tarball installation. Vite serves the demo. Tailwind compiles prefixed utilities once. No preflight or consumer Tailwind setup is required.
- Astryx Neutral informs the Figtree type, grayscale, stacked layout and role-based tokens. Its React 19 runtime is incompatible with the requested React 18 baseline. The supplied LayoutSidebarLayout template and Neutral specification guide an independent implementation. The downloaded CLI source lacked commander.
- UI UX Pro Max recommended Swiss minimalism, Roboto and indigo for developer tools. The 21st preset combines layered controls with restrained blue highlights. Mixed uses the shared layout, violet and subtle elevation. These are interpretations. Each component shares behavior between presets.
- Radix supplies accessible primitives and FocusScope. cmdk supplies command navigation, DayPicker handles calendar semantics, react-resizable-panels handles splitters, dnd-kit handles sorting, Tiptap handles editing and react-markdown provides safe Markdown defaults. Lucide supplies icons. clsx and tailwind-merge compose classes. The resolver connects Zod and React Hook Form.
- Fontsource provides local demo fonts. Playwright Core drives installed Chrome. ESLint, PostCSS, Prettier, jsdom, Vite and V8 coverage support the build and test workflow.
