import type { StorybookConfig } from "@storybook/react-vite";
export default {
  framework: "@storybook/react-vite",
  stories: ["../src/**/*.stories.tsx", "../src/**/*.mdx"],
  addons: ["@storybook/addon-docs"],
} satisfies StorybookConfig;
