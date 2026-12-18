import { it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button, Accordion, ToggleButton } from "../src";
it("supports keyboard actions and prevents duplicate submission", async () => {
  const user = userEvent.setup();
  const click = vi.fn();
  render(
    <>
      <Button onClick={click}>Save</Button>
      <Button onClick={click} loading>
        Sending
      </Button>
      <ToggleButton>Pin</ToggleButton>
    </>,
  );
  await user.tab();
  await user.keyboard("{Enter}");
  await user.tab();
  await user.keyboard(" ");
  expect(click).toHaveBeenCalledTimes(1);
  expect(screen.getByText("Pin")).toHaveAttribute("aria-pressed", "true");
});
it("opens accordion items on space", async () => {
  const user = userEvent.setup();
  render(
    <Accordion
      type="single"
      items={[{ value: "a", label: "Details", content: "More" }]}
    />,
  );
  await user.tab();
  await user.keyboard(" ");
  expect(screen.getByText("More")).toBeVisible();
});

it("makes overflowing code reachable by keyboard", async () => {
  const { CodeBlock } = await import("../src");
  render(<CodeBlock>npm install ./forma-kit-ui-1.0.0.tgz</CodeBlock>);
  await userEvent.setup().tab();
  expect(screen.getByText(/npm install/)).toHaveFocus();
});
