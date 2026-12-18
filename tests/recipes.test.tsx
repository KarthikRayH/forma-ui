import { it, expect, vi, beforeAll } from "vitest";
import { render, act } from "@testing-library/react";
import type { ComponentType } from "react";
import { ThemeProvider, ToastProvider } from "../src";
import catalog from "../examples/catalog.json";
const recipes = import.meta.glob<{ default: ComponentType }>(
  "../examples/recipes/*.tsx",
  { eager: true },
);
beforeAll(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
  }));
});
it.each(catalog)("renders $name in a themed subtree", async ({ name }) => {
  const Example = recipes["../examples/recipes/" + name + ".tsx"].default;
  const { container } = render(
    <ThemeProvider>
      <ToastProvider>
        <Example />
      </ToastProvider>
    </ThemeProvider>,
  );
  await act(async () => {});
  expect(container.querySelector(".fu-root")?.firstElementChild).toBeTruthy();
});
