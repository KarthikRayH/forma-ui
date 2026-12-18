import { it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DataGrid, VirtualList, TreeView } from "../src";
it("filters, pages, sorts and selects records by ID", async () => {
  const user = userEvent.setup(),
    change = vi.fn();
  render(
    <DataGrid
      columns={[{ key: "item", label: "Item" }]}
      rows={[
        { id: "a", item: "Zinc" },
        { id: "b", item: "Lead" },
      ]}
      onSelectionChange={change}
      pageSize={1}
    />,
  );
  await user.click(screen.getByLabelText("Next page"));
  expect(screen.getByText("Lead")).toBeVisible();
  await user.click(screen.getByText("Item"));
  await user.click(screen.getByLabelText("Select b"));
  expect(change).toHaveBeenCalledWith(["b"]);
  await user.type(screen.getByLabelText("Filter rows"), "zin");
  expect(screen.getByText("Zinc")).toBeVisible();
});
it("limits the rendered rows", () => {
  render(<VirtualList count={50000} renderRow={(i) => i} rowHeight={32} />);
  expect(screen.getAllByRole("listitem").length).toBeLessThan(20);
});
it("supports keyboard tree controls", async () => {
  const user = userEvent.setup();
  render(
    <TreeView
      aria-label="Folders"
      nodes={[
        { id: "a", label: "Root", children: [{ id: "b", label: "Leaf" }] },
      ]}
    />,
  );
  await user.tab();
  await user.keyboard("{ArrowRight}{ArrowRight}");
  expect(screen.getByText("Leaf")).toHaveFocus();
});
