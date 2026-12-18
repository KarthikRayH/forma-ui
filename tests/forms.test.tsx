import { it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { z } from "zod";
import {
  Form,
  FormField,
  Input,
  Switch,
  TagInput,
  PasswordInput,
  useSchemaForm,
} from "../src";
it("validates the form and focuses the first error", async () => {
  const save = vi.fn();
  function Fixture() {
    const form = useSchemaForm(
      z.object({ name: z.string().min(1, "Missing name") }),
    );
    return (
      <Form methods={form} onSubmit={save}>
        <FormField label="Name" error={form.formState.errors.name?.message}>
          <Input {...form.register("name")} />
        </FormField>
        <button>Submit</button>
      </Form>
    );
  }
  render(<Fixture />);
  const user = userEvent.setup();
  await user.click(screen.getByText("Submit"));
  expect(await screen.findByRole("alert")).toHaveTextContent("Missing name");
  expect(screen.getByLabelText("Name")).toHaveFocus();
  await user.keyboard("Ada{Enter}");
  expect(save).toHaveBeenCalled();
});
it("handles switches, removable tags and password visibility", async () => {
  const user = userEvent.setup();
  render(
    <>
      <Switch aria-label="Active" />
      <TagInput aria-label="Keywords" />
      <PasswordInput aria-label="Password" />
    </>,
  );
  await user.tab();
  await user.keyboard(" ");
  expect(screen.getByRole("switch")).toBeChecked();
  await user.tab();
  await user.keyboard("one{Enter}one,");
  await user.click(screen.getByLabelText("Remove one"));
  expect(screen.queryByText("one")).toBeNull();
  await user.click(screen.getByLabelText("Show password"));
  expect(screen.getByLabelText("Password")).toHaveAttribute("type", "text");
});
