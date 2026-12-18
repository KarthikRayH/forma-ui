import { localApi } from "./examples/api";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins: [react(), localApi()],
  build: { outDir: "site" },
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
    coverage: { include: ["src/**/*.{ts,tsx}"], exclude: ["**/*.stories.*"] },
  },
});
