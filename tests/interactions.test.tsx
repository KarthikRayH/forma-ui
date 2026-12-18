import {
  render,
  screen,
  fireEvent,
  within,
  waitFor,
  act,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useRef } from "react";
import { it, expect, vi } from "vitest";
import {
  Button,
  CopyButton,
  DateRangePicker,
  MultiSelect,
  RadioGroup,
  CheckboxGroup,
  FileUpload,
  ThemeProvider,
  Carousel,
  Image,
  Avatar,
  ToastProvider,
  useToast,
  useMediaQuery,
  useFocusTrap,
  useClickOutside,
  Chart,
  Table,
  Stepper,
  TagInput,
  ToggleGroup,
  Transition,
  RichTextEditor,
  Rating,
} from "../src";
const options = [
  { label: "Email", value: "email" },
  { label: "Phone", value: "phone" },
];
it("blocks a disabled slotted link and forwards native data attributes", async () => {
  const run = vi.fn();
  render(
    <Button asChild disabled data-test="slot">
      <a href="#test" onClick={run}>
        Link
      </a>
    </Button>,
  );
  const link = screen.getByRole("link");
  expect(link).toHaveAttribute("data-test", "slot");
  await userEvent.setup().click(link);
  expect(run).not.toHaveBeenCalled();
});
it("copies, reports success and reports denied clipboard permission", async () => {
  const user = userEvent.setup();
  render(<CopyButton text="Example" />);
  await user.click(screen.getByRole("button"));
  expect(screen.getByText("Copied")).toBeVisible();
  expect(await navigator.clipboard.readText()).toBe("Example");
  vi.spyOn(navigator.clipboard, "writeText").mockRejectedValueOnce(
    new Error("Denied"),
  );
  await user.click(screen.getByRole("button"));
  expect(screen.getByText("Copy failed")).toBeVisible();
});
it("applies date bounds and emits both values", () => {
  const change = vi.fn();
  render(<DateRangePicker name="from" onValueChange={change} />);
  fireEvent.change(screen.getByLabelText("Start date"), {
    target: { value: "2026-03-05" },
  });
  const end = screen.getByLabelText("End date");
  expect(end).toHaveAttribute("min", "2026-03-05");
  fireEvent.change(end, { target: { value: "2026-03-06" } });
  expect(change).toHaveBeenLastCalledWith(["2026-03-05", "2026-03-06"]);
});
it("groups native input choices and emits multi-select values", async () => {
  const user = userEvent.setup(),
    change = vi.fn();
  render(
    <>
      <CheckboxGroup label="Channels" options={options} />
      <RadioGroup label="Preferred" options={options} />
      <MultiSelect
        aria-label="Contact via"
        options={options}
        onValueChange={change}
      />
    </>,
  );
  const choices = within(screen.getByRole("group", { name: "Channels" }));
  const box = choices.getByLabelText("Email");
  await user.click(box);
  expect(box).toBeChecked();
  await user.click(box);
  expect(box).not.toBeChecked();
  const radio = screen.getByRole("radio", { name: "Phone" });
  await user.click(radio);
  expect(radio).toBeChecked();
  await user.selectOptions(screen.getByRole("listbox"), ["email", "phone"]);
  expect(change).toHaveBeenLastCalledWith(["email", "phone"]);
});
it("submits tags under a shared name and respects read-only state", async () => {
  const user = userEvent.setup(),
    change = vi.fn();
  const { rerender } = render(
    <form>
      <TagInput
        name="tags"
        defaultValue={["React", "UI"]}
        onValueChange={change}
      />
    </form>,
  );
  await user.tab();
  await user.click(screen.getByRole("textbox"));
  await user.keyboard("{Backspace}");
  expect(change).toHaveBeenCalledWith(["React"]);
  expect(new FormData(document.querySelector("form")!).getAll("tags")).toEqual([
    "React",
  ]);
  rerender(<TagInput value={["React"]} readOnly onValueChange={change} />);
  await user.click(screen.getByRole("textbox"));
  await user.keyboard("{Backspace}");
  expect(change).toHaveBeenCalledTimes(1);
});
it("passes selected files to a consumer and announces the file name", async () => {
  const onFiles = vi.fn();
  render(<FileUpload aria-label="Upload" onFiles={onFiles} />);
  const file = new File(["data"], "notes.txt", { type: "text/plain" });
  await userEvent.setup().upload(screen.getByLabelText("Upload"), file);
  expect(onFiles).toHaveBeenCalledWith([file]);
  expect(screen.getByText("notes.txt")).toBeVisible();
});
it("exposes a usable focus cycle and restores the previous focus", async () => {
  const user = userEvent.setup(),
    outside = vi.fn();
  function Fixture() {
    const scope = useFocusTrap();
    const wrapper = useRef<HTMLDivElement>(null);
    useClickOutside(wrapper, outside);
    return (
      <div ref={wrapper}>
        <div tabIndex={-1} ref={scope}>
          <Button>A</Button>
          <Button>B</Button>
        </div>
      </div>
    );
  }
  const { unmount } = render(<Fixture />);
  expect(screen.getByText("A")).toHaveFocus();
  await user.tab({ shift: true });
  expect(screen.getByText("B")).toHaveFocus();
  await user.tab();
  expect(screen.getByText("A")).toHaveFocus();
  fireEvent.pointerDown(document.body);
  expect(outside).toHaveBeenCalledTimes(1);
  unmount();
  fireEvent.pointerDown(document.body);
  expect(outside).toHaveBeenCalledTimes(1);
});
it("cleans up the media query listener", () => {
  const remove = vi.fn(),
    add = vi.fn();
  vi.stubGlobal("matchMedia", () => ({
    matches: true,
    removeEventListener: remove,
    addEventListener: add,
  }));
  function Fixture() {
    return <div>{useMediaQuery("(min-width: 10px)") ? "wide" : "small"}</div>;
  }
  const { unmount } = render(<Fixture />);
  expect(screen.getByText("wide")).toBeTruthy();
  unmount();
  expect(remove).toHaveBeenCalledWith("change", add.mock.calls[0][1]);
  vi.unstubAllGlobals();
});
it("queues a notification and dismisses it", async () => {
  function Trigger() {
    const toast = useToast();
    return <Button onClick={() => toast({ title: "Saved" })}>Notify</Button>;
  }
  const user = userEvent.setup();
  render(
    <ThemeProvider>
      <ToastProvider>
        <Trigger />
      </ToastProvider>
    </ThemeProvider>,
  );
  await user.click(screen.getByText("Notify"));
  expect(screen.getByText("Saved")).toBeVisible();
  await user.click(screen.getByLabelText("Dismiss"));
  await waitFor(() => expect(screen.queryByText("Saved")).toBeNull());
});
it("retains accessible descriptions across every chart variant", () => {
  for (const type of ["line", "pie", "bar", "area"] as const) {
    const { unmount } = render(
      <Chart
        type={type}
        label="Activity"
        labels={["Mon", "Tue"]}
        data={[8, 12]}
      />,
    );
    expect(
      screen.getByRole("img", { name: /Mon = 8, Tue = 12/ }),
    ).toBeVisible();
    unmount();
  }
});
it("handles failed images and bounded slide navigation", async () => {
  const user = userEvent.setup();
  render(
    <>
      <Image src="/original" fallback="/replacement" alt="Product" />
      <Avatar name="Ada Lee" />
      <Carousel aria-label="Tour">
        <div>Start</div>
        <div>Finish</div>
      </Carousel>
    </>,
  );
  const img = screen.getByAltText("Product");
  fireEvent.error(img);
  expect(img).toHaveAttribute("src", "/replacement");
  expect(screen.getByText("AL")).toBeVisible();
  await user.click(screen.getByLabelText("Next page"));
  expect(screen.getByText("Finish")).toBeVisible();
  expect(screen.getByLabelText("Next page")).toBeDisabled();
});
it("moves a virtual window and supports empty filtering", async () => {
  const user = userEvent.setup();
  render(
    <Table
      virtual
      sticky
      searchable
      selectable
      rows={Array.from({ length: 500 }, (_, i) => ({
        id: String(i),
        name: "Row " + i,
      }))}
      columns={[{ label: "Name", key: "name", render: (r) => <b>{r.name}</b> }]}
      height={160}
      rowHeight={48}
    />,
  );
  const viewport = screen.getByRole("table").parentElement!;
  fireEvent.scroll(viewport, { target: { scrollTop: 4800 } });
  expect(screen.getByText("Row 100")).toBeVisible();
  await user.type(screen.getByRole("searchbox"), "absent");
  expect(screen.getByText("No results")).toBeVisible();
});
it("changes step, selection, rating and conditional content", async () => {
  const user = userEvent.setup();
  const { rerender } = render(
    <>
      <Stepper steps={["Start", "Finish"]} />
      <ToggleGroup type="single" aria-label="Method" options={options} />
      <Rating />
    </>,
  );
  await user.click(screen.getByText("2. Finish"));
  expect(screen.getByText("2. Finish")).toHaveAttribute("aria-current", "step");
  await user.click(screen.getByText("Email"));
  expect(screen.getByText("Email")).toHaveAttribute("aria-checked", "true");
  await user.click(screen.getByLabelText("3 of 5"));
  expect(screen.getByLabelText("3 of 5")).toBeChecked();
  rerender(<Transition show={false}>Hidden</Transition>);
  expect(screen.queryByText("Hidden")).toBeNull();
});
it("synchronizes controlled editor changes and read-only state", async () => {
  const { rerender } = render(<RichTextEditor value="<p>Alpha</p>" />);
  await act(async () => {});
  expect(await screen.findByText("Alpha")).toBeVisible();
  rerender(<RichTextEditor value="<p>Beta</p>" readOnly />);
  expect(await screen.findByText("Beta")).toBeVisible();
  expect(screen.getByRole("textbox")).toHaveAttribute(
    "contenteditable",
    "false",
  );
});
