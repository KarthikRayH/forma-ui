import type { ComponentType } from "react";
import { ThemeProvider } from "../src/theme";
import { presets } from "../examples/presets";
type Props = Record<string, unknown>;
type Sample = ComponentType<{ args?: Props }>;
const variants: Record<string, Props[]> = {
  Button: [
    ...["solid", "outline", "soft", "ghost", "link"].map((variant) => ({
      variant,
    })),
    ...["sm", "md", "lg"].map((size) => ({ size })),
    ...["primary", "neutral", "success", "danger"].map((intent) => ({
      intent,
    })),
  ],
  Badge: ["soft", "solid", "outline"].map((variant) => ({ variant })),
  Alert: ["success", "info", "warning", "danger"].map((intent) => ({ intent })),
  Chart: ["bar", "pie", "line", "area"].map((type) => ({ type })),
  Result: [404, 500, "success"].map((status) => ({ status })),
  Heading: [1, 2, 3, 4, 5, 6].map((level) => ({ level })),
  Avatar: [24, 40, 64].map((size) => ({ size })),
};
const states: Record<string, Props[]> = {
  Button: [{}, { disabled: true }, { loading: true }],
  Progress: [{ value: 0 }, { value: 50 }, { value: 100 }, { value: null }],
  Switch: [
    { defaultChecked: true },
    { defaultChecked: false },
    { disabled: true },
  ],
  ToggleButton: [{ defaultPressed: true }, { disabled: true }],
  FormField: [{}, { error: "Username is required" }],
  Skeleton: [{}, { style: { width: "50%" } }],
  Rating: [{ defaultValue: "1" }, { defaultValue: "5" }, { disabled: true }],
  RichTextEditor: [{ readOnly: true }, {}],
  Table: [{ rows: [] }, { selectable: true, searchable: true }],
  DataGrid: [{ rows: [] }, { sticky: true }],
  Pagination: [{ defaultPage: 1 }, { defaultPage: 8 }],
};
export function matrix(
  name: string,
  Example: Sample,
  kind: "variants" | "states",
) {
  const choices =
    kind === "variants"
      ? variants[name]
      : (states[name] ??
        (/^(Input|NumberInput|PasswordInput|TimePicker|DatePicker|ColorPicker|SearchInput|Textarea|Select|Combobox|Checkbox|Radio|MultiSelect)$/.test(
          name,
        )
          ? [
              {},
              { disabled: true },
              { "aria-invalid": true },
              { readOnly: true },
            ]
          : undefined));
  if (choices)
    return (
      <div style={{ display: "grid", gap: 18 }}>
        {choices.map((args, i) => (
          <div key={i}>
            <p style={{ marginBottom: 6 }}>
              {Object.entries(args)
                .map(([k, v]) => k + " = " + String(v))
                .join(", ") || "Default"}
            </p>
            <Example args={args} />
          </div>
        ))}
      </div>
    );
  const options =
    kind === "variants" ? presets : (["light", "dark", "contrast"] as const);
  return (
    <div style={{ display: "grid", gap: 16 }}>
      {options.map((v) => (
        <ThemeProvider
          key={v}
          mode={v === "light" || v === "dark" || v === "contrast" ? v : "light"}
          preset={
            v === "light" || v === "dark" || v === "contrast" ? "mixed" : v
          }
          style={{ padding: 16 }}
        >
          <p style={{ marginBottom: 12 }}>{v}</p>
          <Example />
        </ThemeProvider>
      ))}
    </div>
  );
}
