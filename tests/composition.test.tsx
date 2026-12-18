import { createRef, type ElementType } from "react";
import { it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as ui from "../src";
const composable = [
  ui.Box,
  ui.Container,
  ui.Stack,
  ui.HStack,
  ui.VStack,
  ui.Grid,
  ui.Flex,
  ui.Spacer,
  ui.Card,
  ui.Sidebar,
  ui.Header,
  ui.Footer,
  ui.PageShell,
  ui.Heading,
  ui.Text,
  ui.Link,
  ui.Code,
  ui.CodeBlock,
  ui.Blockquote,
  ui.List,
  ui.Kbd,
  ui.Prose,
  ui.ButtonGroup,
  ui.Label,
  ui.HelperText,
  ui.ErrorMessage,
  ui.Fieldset,
  ui.EmptyState,
  ui.AvatarGroup,
  ui.Icon,
  ui.Navbar,
  ui.SidebarNav,
  ui.SkipLink,
  ui.BottomNav,
];
it.each(
  composable.map(
    (Component) =>
      [
        Component.displayName ??
          (Component as unknown as { render: { name: string } }).render.name,
        Component,
      ] as const,
  ),
)("%s composes child attributes and forwards the ref", (_name, C) => {
  const Component: ElementType = C;
  const ref = createRef<HTMLElement>();
  render(
    <Component asChild className="inherited" ref={ref}>
      <span className="local">Child</span>
    </Component>,
  );
  expect(ref.current).toBe(screen.getByText("Child"));
  expect(ref.current).toHaveClass("local", "inherited");
});
it("presents every status and a dismissible alert", async () => {
  const user = userEvent.setup(),
    dismiss = vi.fn();
  render(
    <>
      <ui.Result status="success" />
      <ui.Result status={500} />
      <ui.Banner intent="danger" onDismiss={dismiss}>
        Offline
      </ui.Banner>
      <ui.Progress aria-label="Loading" />
      <ui.CircularProgress aria-label="Saving" value={null} />
    </>,
  );
  expect(screen.getByRole("alert")).toHaveTextContent("Offline");
  await user.click(screen.getByLabelText("Dismiss"));
  expect(dismiss).toHaveBeenCalledOnce();
  expect(screen.getByText(/500/)).toBeVisible();
  expect(screen.getByText("Success")).toBeVisible();
  expect(screen.getAllByRole("progressbar")).toHaveLength(2);
});
it("supports an explicit fetch action when observers are unavailable", async () => {
  const load = vi.fn();
  render(<ui.InfiniteScroll hasMore loadMore={load} />);
  fireEvent.click(screen.getByText("Load more"));
  expect(load).toHaveBeenCalledOnce();
});
it("moves to parent and closes a branch using keyboard navigation", async () => {
  const user = userEvent.setup();
  render(
    <ui.TreeView
      nodes={[
        { id: "1", label: "Root", children: [{ id: "2", label: "Child" }] },
        { id: "3", label: "Last" },
      ]}
      defaultExpanded={["1"]}
    />,
  );
  await user.tab();
  await user.keyboard("{End}");
  expect(screen.getByText("Last")).toHaveFocus();
  await user.keyboard("{Home}{ArrowDown}{ArrowLeft}{ArrowLeft}");
  expect(screen.queryByText("Child")).toBeNull();
  await user.keyboard("{ArrowDown}{ArrowUp}{Enter}");
  expect(screen.getByText("Root")).toHaveAttribute("aria-selected", "true");
});
it("allows keyboard users to select filtered commands", async () => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  const run = vi.fn(),
    user = userEvent.setup();
  render(
    <ui.ThemeProvider>
      <ui.CommandPalette
        trigger={<ui.Button>Run</ui.Button>}
        items={[{ label: "First" }, { label: "Second", onSelect: run }]}
      />
    </ui.ThemeProvider>,
  );
  await user.click(screen.getByText("Run"));
  await user.keyboard("sec{Enter}");
  expect(run).toHaveBeenCalledOnce();
  vi.unstubAllGlobals();
});
it("traps focus until the region is unmounted", async () => {
  const user = userEvent.setup();
  const { unmount } = render(
    <ui.FocusTrap>
      <button>First</button>
      <button>Last</button>
    </ui.FocusTrap>,
  );
  expect(screen.getByText("First")).toHaveFocus();
  await user.tab({ shift: true });
  expect(screen.getByText("Last")).toHaveFocus();
  unmount();
});
