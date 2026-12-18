import { it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tabs } from "../src";
it("navigates past a disabled tab", async () => {
  render(
    <Tabs
      label="Views"
      items={["one", "two", "three"].map((value) => ({
        value,
        label: value,
        content: value + " panel",
        disabled: value === "two",
      }))}
    />,
  );
  const user = userEvent.setup();
  await user.tab();
  await user.keyboard("{ArrowRight}");
  expect(screen.getByRole("tabpanel")).toHaveTextContent("three panel");
});
