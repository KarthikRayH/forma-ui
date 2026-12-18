# Component conventions

Use PascalCase folders in src/components/ui. Each exports a named React component, its typed props and a barrel. Keep native events, spread attributes on the primary element and forward its ref. Use asChild on composition primitives. Use value, defaultValue and onValueChange for selections, open, defaultOpen and onOpenChange for disclosures. Native controls retain native signatures. Use cva for shared variant axes and cn for overrides.

Use only semantic --fu-* tokens in component styles. Set preset, direction and mode at the closest ThemeProvider. Use logical spacing and honor reduced motion. At 640, 768, 1024 and 1280px use the Tailwind sm, md, lg and xl breakpoints. Preserve server rendering and avoid reading window at module scope.

Add a live example and story file for each control. Verify semantics with Testing Library, keyboard operation with user-event, browser contrast with axe, and layout at 320px and desktop. Target 90% line coverage. Run npm run check before release.
