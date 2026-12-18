import { it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SortableList, Markdown } from "../src";
it("allows reordering without dragging", async () => {
  render(
    <SortableList
      defaultItems={[
        { label: "First", id: "1" },
        { label: "Second", id: "2" },
      ]}
    />,
  );
  await userEvent.setup().click(screen.getByLabelText("Move Second up"));
  expect(screen.getAllByRole("listitem")[0]).toHaveTextContent("Second");
});
it("excludes raw HTML in Markdown", () => {
  render(<Markdown>{"**Hello** <script>danger</script>"}</Markdown>);
  expect(screen.getByText("Hello").tagName).toBe("STRONG");
  expect(document.querySelector("script")).toBeNull();
});
