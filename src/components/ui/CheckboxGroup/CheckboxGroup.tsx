"use client";
import { useControllableState } from "../../../utils.js";
import * as React from "react";
import { Checkbox } from "../Checkbox/index.js";
import { Fieldset } from "../Fieldset/index.js";
export interface CheckboxGroupProps extends Omit<
  React.FieldsetHTMLAttributes<HTMLFieldSetElement>,
  "defaultValue" | "value"
> {
  label: string;
  options: { label: string; value: string; disabled?: boolean }[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (next: string[]) => void;
}
/** Select any number of options from a labeled set. */
export const CheckboxGroup = React.forwardRef<
  HTMLFieldSetElement,
  CheckboxGroupProps
>(function CheckboxGroup(
  { value, defaultValue = [], onValueChange, options, label, name, ...props },
  ref,
) {
  const [v, set] = useControllableState(value, defaultValue, onValueChange);
  const id = React.useId();
  return (
    <Fieldset {...props} ref={ref}>
      <legend>{label}</legend>
      {options.map((o) => (
        <label className="fu-choice" key={o.value}>
          <Checkbox
            name={name ?? id}
            disabled={o.disabled}
            value={o.value}
            checked={v.includes(o.value)}
            onChange={(e) =>
              set(
                e.target.checked
                  ? [...v, o.value]
                  : v.filter((x) => x !== o.value),
              )
            }
          />
          {o.label}
        </label>
      ))}
    </Fieldset>
  );
});
