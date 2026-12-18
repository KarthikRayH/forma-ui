"use client";
import { useControllableState } from "../../../utils.js";
import * as React from "react";
import { Input, type InputProps } from "../Input/index.js";
import { Tag } from "../Tag/index.js";
/** Add unique tags with Enter or comma and remove them individually. */
export const TagInput = React.forwardRef<
  HTMLInputElement,
  Omit<InputProps, "value" | "defaultValue"> & {
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (v: string[]) => void;
  }
>(function TagInput(
  { value, defaultValue = [], onValueChange, onKeyDown, name, ...props },
  ref,
) {
  const [tags, set] = useControllableState(value, defaultValue, onValueChange);
  const locked = props.disabled || props.readOnly;
  return (
    <div className="fu-tags">
      {tags.map((t) => (
        <React.Fragment key={t}>
          <Tag
            onRemove={
              locked ? undefined : () => set(tags.filter((x) => x !== t))
            }
          >
            {t}
          </Tag>
          {name && (
            <input
              type="hidden"
              name={name}
              disabled={props.disabled}
              value={t}
            />
          )}
        </React.Fragment>
      ))}
      <Input
        {...props}
        ref={ref}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (locked || e.defaultPrevented || e.nativeEvent.isComposing) return;
          const t = e.currentTarget.value.trim();
          if (t && ["Enter", ","].includes(e.key)) {
            e.preventDefault();
            if (!tags.includes(t)) set([...tags, t]);
            e.currentTarget.value = "";
          } else if (!t && e.key === "Backspace") set(tags.slice(0, -1));
        }}
      />
    </div>
  );
});
export type TagInputProps = React.ComponentPropsWithoutRef<typeof TagInput>;
