import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/figtree/index.css";
import "@fontsource-variable/roboto/index.css";
import type { Preview } from "@storybook/react-vite";
import { ThemeProvider } from "../src/theme.js";
import "../src/styles/index.css";
export default {
  globalTypes: {
    preset: {
      toolbar: {
        icon: "paintbrush",
        items: ["mixed", "astryx", "pro", "21st"],
        dynamicTitle: true,
      },
    },
    mode: {
      toolbar: {
        icon: "sun",
        items: ["light", "dark", "contrast"],
        dynamicTitle: true,
      },
    },
    dir: { toolbar: { icon: "globe", items: ["ltr", "rtl"] } },
  },
  initialGlobals: { mode: "light", preset: "mixed", dir: "ltr" },
  decorators: [
    (Story, { globals }) => (
      <ThemeProvider
        preset={globals.preset}
        mode={globals.mode}
        dir={globals.dir}
        style={{ padding: 24 }}
      >
        <Story />
      </ThemeProvider>
    ),
  ],
} satisfies Preview;
