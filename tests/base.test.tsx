import { it, expect, vi } from "vitest";
import { render, renderHook, act } from "@testing-library/react";
import {
  cn,
  useDisclosure,
  useControllableState,
  ThemeProvider,
} from "../src/index";
it("scopes tokens, direction and mode", () => {
  const { getByText } = render(
    <ThemeProvider preset="pro" mode="dark" dir="rtl">
      Test
    </ThemeProvider>,
  );
  expect(getByText("Test")).toHaveAttribute("data-fu", "pro");
  expect(getByText("Test")).toHaveAttribute("dir", "rtl");
  expect(cn("p-2", false, "p-4")).toBe("p-4");
});
it("supports both controlled and internal state", () => {
  const change = vi.fn();
  const { result } = renderHook(() =>
    useControllableState<number>(1, 0, change),
  );
  act(() => result.current[1](2));
  expect(change).toHaveBeenCalledWith(2);
  expect(result.current[0]).toBe(1);
  const { result: r } = renderHook(() => useDisclosure());
  act(() => r.current.toggle());
  expect(r.current.isOpen).toBe(true);
});
