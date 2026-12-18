import { it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider, Dialog, AlertDialog, Button } from "../src";
it("opens in the themed portal and restores focus on Escape", async () => {
  const user = userEvent.setup();
  render(
    <ThemeProvider mode="dark">
      <Dialog title="Settings" trigger={<Button>Launch</Button>}>
        <Button>Save</Button>
      </Dialog>
    </ThemeProvider>,
  );
  await user.tab();
  await user.keyboard("{Enter}");
  expect(screen.getByRole("dialog").closest("[data-mode]")).toHaveAttribute(
    "data-mode",
    "dark",
  );
  expect(screen.getByText("Save")).toHaveFocus();
  await user.keyboard("{Escape}");
  await waitFor(() => expect(screen.getByText("Launch")).toHaveFocus());
});
it("requires an explicit confirmation", async () => {
  const user = userEvent.setup();
  const confirm = vi.fn();
  render(
    <AlertDialog
      title="Proceed?"
      description="Save changes"
      onConfirm={confirm}
      trigger={<Button>Open</Button>}
    />,
  );
  await user.click(screen.getByText("Open"));
  expect(screen.getByText("Cancel")).toHaveFocus();
  await user.tab();
  await user.keyboard("{Enter}");
  expect(confirm).toHaveBeenCalledTimes(1);
});
