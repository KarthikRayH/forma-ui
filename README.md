# Forma UI

A React component library with 123 independent entry points, four design presets, light, dark and high contrast modes, and a local catalog. Use the same props and state handlers in all presets.

## Try the catalog

Use Node 22.18 or newer with npm. Run these commands in the repository.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Search with ⌘ K or Ctrl K. Open any tile to try the component or copy its TypeScript example. The bookmark icon saves a component. Use **Customize theme** to change the accent and text direction. **Install** downloads an archive and shows the provider code for your current settings.

The **Examples** page is an editable project dashboard. Create or rename projects and change their status. The counters, filters and paginated table use the same data. The Button preview opens this project form too. A local SQLite database in `.local/forma.sqlite` keeps projects, saved items and preferences between visits. This is a single-user example with a loopback-only API. The published frontend assets in `site/` require the API. Use `npm run build` followed by `npm run preview` for a production-build preview.

## Use in another project

The included archive installs locally. To regenerate it after editing source, run `npm run package`. Copy `forma-kit-ui-1.0.0.tgz` into a React 18.3 project and install it there.

```sh
npm install ./forma-kit-ui-1.0.0.tgz
```

Import the stylesheet once at the app root. The archive contains compiled CSS, Latin variable fonts and TypeScript declarations. Consumer projects need an ESM-capable bundler and React with React DOM. The catalog server, Tailwind configuration and Storybook stay in this repository.

```tsx
import { Button, ThemeProvider } from "@forma-kit/ui"
import "@forma-kit/ui/styles.css"

export default function App() {
  return (
    <ThemeProvider preset="mixed" mode="light">
      <Button onClick={() => console.log("Ready")}>Get started</Button>
    </ThemeProvider>
  )
}
```

For a single-component entry point, use `import { Button } from "@forma-kit/ui/Button"`. The root exports components, prop types, hooks and utilities. All React and DOM behavior is shared between styles. The package is private and available as a tarball, with no npm registry publication required. The library has no dependency on the example API.

## Style a project

| Preset | Design |
| --- | --- |
| `mixed` | Inter, violet, rounded controls, light elevation |
| `astryx` | Figtree, neutral contrast, pill controls, spacious layout |
| `21st` | Inter, blue accents and layered borders and shadows |
| `pro` | Roboto, indigo, compact geometry and flat surfaces |

Choose `mode="light"`, `"dark"` or `"contrast"` independently. Set `dir="rtl"` at the provider. Presets can be scoped to a page or a subtree. Dialogs, menus and tooltips mount inside the nearest provider. Override tokens on the provider or use scoped CSS. Define colors for every mode you ship and check text and focus contrast after changing them.

```tsx
<ThemeProvider
  preset="pro"
  mode="dark"
  tokens={{
    "--fu-primary": "#8ce9ce",
    "--fu-on-primary": "#092c23",
    "--fu-radius": "12px",
    "--fu-font": "system-ui, sans-serif"
  }}
>
  <Button>Continue</Button>
</ThemeProvider>
```

[Base tokens](src/styles/tokens.css) include semantic colors, type scale, spacing, radius, shadows, stacking order and motion. [Mode overrides](src/styles/modes.css) handle reduced motion and contrast. Each preset has its own CSS file in [src/styles](src/styles). The utility classes use the `ft-` prefix and the library classes use `fu-`. CSS preflight is disabled.

## Integration notes

- Native inputs use native change events. Pass `checked` and `onCheckedChange` to Switch. Use `value` and `onValueChange` for composite selections. Omit the controlled value and use the corresponding default prop for local state.
- For schema validation, see [the project form](examples/Examples.tsx). Wrap a registered input with FormField for label, hint and error associations. FileUpload returns File objects so each app can decide how to upload and validate them.
- Use ToastProvider and useToast to enqueue notifications. Use an accessible name on icon buttons, progress indicators, sliders and navigation landmarks. Provide a focusable trigger to overlays. The focus trap utility is for inline regions with a visible exit.
- Table uses stable string row IDs. Enable `virtual` for fixed-height rows and set `rowHeight` to match the rendered row. DataGrid adds filtering, selection and pagination. The default search and sort operate on local data. Combobox is a native editable datalist. Date and time input displays follow the browser locale.
- Chart handles one numeric series. Supply text labels and a descriptive name. Use nonnegative values for pie charts. Tiptap emits HTML. Apply your app’s content policy before storing or displaying user-submitted HTML. The Markdown component skips raw HTML.
- The standalone examples use Lucide icons and some use sample photos. When copying one of these files, import the relevant assets into your own project. Replace the sample click handlers with your business logic. See [examples/recipes](examples/recipes).
- Test translated labels, consumer overrides, touch targets and assistive technology in the host app. Automated checks do not establish WCAG conformance. This project targets React 18.3. React 19 is permitted by peer ranges and has not been separately verified.

## Develop and verify

| Command | Purpose |
| --- | --- |
| `npm run dev` | Package the current source and start the catalog and local API |
| `npm run storybook` | Open the interactive stories on port 6006 |
| `npm run stories` | Regenerate story files and usage MDX from the catalog and recipes |
| `npm run check` | Lint, strict type check, run Vitest and build Storybook |
| `npm run coverage` | Report V8 library coverage |
| `npm run build` | Generate the archive, declarations, CSS and example app |
| `npm run test:package` | Install the archive in a temporary React project and verify every import |
| `npm run review` | Run local Playwright and axe checks with an in-memory database and installed Chrome |

The browser review uses port 5198. Run it after building the package. Storybook includes a default, variant and state galleries, a dark example, and a playground for every component. The toolbar controls style, mode and direction. See [conventions](CONVENTIONS.md), [decisions](DECISIONS.md) and [delivery checklist](PLAN.md).

## Components

### Layout

[Box](src/components/ui/Box/Box.tsx) · [Container](src/components/ui/Container/Container.tsx) · [Stack](src/components/ui/Stack/Stack.tsx) · [HStack](src/components/ui/HStack/HStack.tsx) · [VStack](src/components/ui/VStack/VStack.tsx) · [Grid](src/components/ui/Grid/Grid.tsx) · [Flex](src/components/ui/Flex/Flex.tsx) · [Divider](src/components/ui/Divider/Divider.tsx) · [Spacer](src/components/ui/Spacer/Spacer.tsx) · [AspectRatio](src/components/ui/AspectRatio/AspectRatio.tsx) · [Card](src/components/ui/Card/Card.tsx) · [Sidebar](src/components/ui/Sidebar/Sidebar.tsx) · [Header](src/components/ui/Header/Header.tsx) · [Footer](src/components/ui/Footer/Footer.tsx) · [PageShell](src/components/ui/PageShell/PageShell.tsx) · [ScrollArea](src/components/ui/ScrollArea/ScrollArea.tsx) · [Collapsible](src/components/ui/Collapsible/Collapsible.tsx) · [Accordion](src/components/ui/Accordion/Accordion.tsx) · [SplitPane](src/components/ui/SplitPane/SplitPane.tsx)

### Typography

[Heading](src/components/ui/Heading/Heading.tsx) · [Text](src/components/ui/Text/Text.tsx) · [Link](src/components/ui/Link/Link.tsx) · [Code](src/components/ui/Code/Code.tsx) · [CodeBlock](src/components/ui/CodeBlock/CodeBlock.tsx) · [Blockquote](src/components/ui/Blockquote/Blockquote.tsx) · [List](src/components/ui/List/List.tsx) · [Kbd](src/components/ui/Kbd/Kbd.tsx) · [Prose](src/components/ui/Prose/Prose.tsx)

### Actions

[Button](src/components/ui/Button/Button.tsx) · [ButtonGroup](src/components/ui/ButtonGroup/ButtonGroup.tsx) · [IconButton](src/components/ui/IconButton/IconButton.tsx) · [ToggleButton](src/components/ui/ToggleButton/ToggleButton.tsx) · [ToggleGroup](src/components/ui/ToggleGroup/ToggleGroup.tsx) · [SplitButton](src/components/ui/SplitButton/SplitButton.tsx) · [FAB](src/components/ui/FAB/FAB.tsx) · [CopyButton](src/components/ui/CopyButton/CopyButton.tsx)

### Forms

[Input](src/components/ui/Input/Input.tsx) · [Textarea](src/components/ui/Textarea/Textarea.tsx) · [NumberInput](src/components/ui/NumberInput/NumberInput.tsx) · [PasswordInput](src/components/ui/PasswordInput/PasswordInput.tsx) · [SearchInput](src/components/ui/SearchInput/SearchInput.tsx) · [OTPInput](src/components/ui/OTPInput/OTPInput.tsx) · [Select](src/components/ui/Select/Select.tsx) · [Combobox](src/components/ui/Combobox/Combobox.tsx) · [MultiSelect](src/components/ui/MultiSelect/MultiSelect.tsx) · [Checkbox](src/components/ui/Checkbox/Checkbox.tsx) · [CheckboxGroup](src/components/ui/CheckboxGroup/CheckboxGroup.tsx) · [Radio](src/components/ui/Radio/Radio.tsx) · [RadioGroup](src/components/ui/RadioGroup/RadioGroup.tsx) · [Switch](src/components/ui/Switch/Switch.tsx) · [Slider](src/components/ui/Slider/Slider.tsx) · [RangeSlider](src/components/ui/RangeSlider/RangeSlider.tsx) · [DatePicker](src/components/ui/DatePicker/DatePicker.tsx) · [DateRangePicker](src/components/ui/DateRangePicker/DateRangePicker.tsx) · [TimePicker](src/components/ui/TimePicker/TimePicker.tsx) · [ColorPicker](src/components/ui/ColorPicker/ColorPicker.tsx) · [FileUpload](src/components/ui/FileUpload/FileUpload.tsx) · [TagInput](src/components/ui/TagInput/TagInput.tsx) · [Rating](src/components/ui/Rating/Rating.tsx) · [Form](src/components/ui/Form/Form.tsx) · [FormField](src/components/ui/FormField/FormField.tsx) · [Label](src/components/ui/Label/Label.tsx) · [HelperText](src/components/ui/HelperText/HelperText.tsx) · [ErrorMessage](src/components/ui/ErrorMessage/ErrorMessage.tsx) · [Fieldset](src/components/ui/Fieldset/Fieldset.tsx)

### Feedback

[Alert](src/components/ui/Alert/Alert.tsx) · [Toast](src/components/ui/Toast/Toast.tsx) · [Banner](src/components/ui/Banner/Banner.tsx) · [Spinner](src/components/ui/Spinner/Spinner.tsx) · [Progress](src/components/ui/Progress/Progress.tsx) · [CircularProgress](src/components/ui/CircularProgress/CircularProgress.tsx) · [Skeleton](src/components/ui/Skeleton/Skeleton.tsx) · [Badge](src/components/ui/Badge/Badge.tsx) · [Indicator](src/components/ui/Indicator/Indicator.tsx) · [EmptyState](src/components/ui/EmptyState/EmptyState.tsx) · [Result](src/components/ui/Result/Result.tsx)

### Overlays

[Dialog](src/components/ui/Dialog/Dialog.tsx) · [AlertDialog](src/components/ui/AlertDialog/AlertDialog.tsx) · [Drawer](src/components/ui/Drawer/Drawer.tsx) · [Popover](src/components/ui/Popover/Popover.tsx) · [Tooltip](src/components/ui/Tooltip/Tooltip.tsx) · [HoverCard](src/components/ui/HoverCard/HoverCard.tsx) · [DropdownMenu](src/components/ui/DropdownMenu/DropdownMenu.tsx) · [ContextMenu](src/components/ui/ContextMenu/ContextMenu.tsx) · [CommandPalette](src/components/ui/CommandPalette/CommandPalette.tsx) · [Lightbox](src/components/ui/Lightbox/Lightbox.tsx)

### Data display

[Avatar](src/components/ui/Avatar/Avatar.tsx) · [AvatarGroup](src/components/ui/AvatarGroup/AvatarGroup.tsx) · [Icon](src/components/ui/Icon/Icon.tsx) · [Tag](src/components/ui/Tag/Tag.tsx) · [Table](src/components/ui/Table/Table.tsx) · [DataGrid](src/components/ui/DataGrid/DataGrid.tsx) · [VirtualList](src/components/ui/VirtualList/VirtualList.tsx) · [TreeView](src/components/ui/TreeView/TreeView.tsx) · [Timeline](src/components/ui/Timeline/Timeline.tsx) · [Stat](src/components/ui/Stat/Stat.tsx) · [Meter](src/components/ui/Meter/Meter.tsx) · [Calendar](src/components/ui/Calendar/Calendar.tsx) · [Carousel](src/components/ui/Carousel/Carousel.tsx) · [Image](src/components/ui/Image/Image.tsx) · [DescriptionList](src/components/ui/DescriptionList/DescriptionList.tsx) · [Chart](src/components/ui/Chart/Chart.tsx)

### Navigation

[Navbar](src/components/ui/Navbar/Navbar.tsx) · [SidebarNav](src/components/ui/SidebarNav/SidebarNav.tsx) · [Menu](src/components/ui/Menu/Menu.tsx) · [Menubar](src/components/ui/Menubar/Menubar.tsx) · [NavigationMenu](src/components/ui/NavigationMenu/NavigationMenu.tsx) · [Tabs](src/components/ui/Tabs/Tabs.tsx) · [Breadcrumbs](src/components/ui/Breadcrumbs/Breadcrumbs.tsx) · [Pagination](src/components/ui/Pagination/Pagination.tsx) · [Stepper](src/components/ui/Stepper/Stepper.tsx) · [SkipLink](src/components/ui/SkipLink/SkipLink.tsx) · [BottomNav](src/components/ui/BottomNav/BottomNav.tsx)

### Utilities

[VisuallyHidden](src/components/ui/VisuallyHidden/VisuallyHidden.tsx) · [Portal](src/components/ui/Portal/Portal.tsx) · [FocusTrap](src/components/ui/FocusTrap/FocusTrap.tsx) · [Transition](src/components/ui/Transition/Transition.tsx) · [ErrorBoundary](src/components/ui/ErrorBoundary/ErrorBoundary.tsx) · [InfiniteScroll](src/components/ui/InfiniteScroll/InfiniteScroll.tsx) · [ResizablePanels](src/components/ui/ResizablePanels/ResizablePanels.tsx) · [SortableList](src/components/ui/SortableList/SortableList.tsx) · [RichTextEditor](src/components/ui/RichTextEditor/RichTextEditor.tsx) · [Markdown](src/components/ui/Markdown/Markdown.tsx)

### Alternate names

The barrel also exports Modal, Sheet, Chip, Tree, Autocomplete, PINInput, Dropzone, KPI, Notification, Loader, StatusPage, DragAndDrop, Animate and VirtualizedList.

## Credits

The supplied Astryx Neutral specification and layout templates informed the neutral preset. The demo imagery comes from the supplied Astryx distribution under the [included notice](examples/assets/ASTRYX-LICENSE). [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) informed the Pro preset. [21st.dev](https://21st.dev) supplied design references linked in [DECISIONS.md](DECISIONS.md). The preset names describe independent interpretations. Bundled font licenses accompany the fonts under `dist/fonts`.
