"use client";
import { cn } from "../../../utils.js";
import { useControllableState } from "../../../utils.js";
import * as React from "react";
import { Star } from "lucide-react";
import { RadioGroup as R } from "radix-ui";
/** Rate using a keyboard-accessible radio group. */
export const Rating = React.forwardRef<
  HTMLDivElement,
  R.RadioGroupProps & { max?: number }
>(function Rating(
  { max = 5, className, value, defaultValue = "", onValueChange, ...props },
  ref,
) {
  const [v, set] = useControllableState(
    value ?? undefined,
    defaultValue ?? "",
    onValueChange,
  );
  return (
    <R.Root
      aria-label="Rating"
      {...props}
      value={v}
      onValueChange={set}
      ref={ref}
      className={cn("fu-rating", className)}
    >
      {Array.from({ length: max }, (_, i) => (
        <R.Item
          key={i}
          aria-label={String(i + 1) + " of " + max}
          value={String(i + 1)}
        >
          <Star fill={i < Number(v) ? "currentColor" : "none"} />
        </R.Item>
      ))}
    </R.Root>
  );
});
export type RatingProps = React.ComponentPropsWithoutRef<typeof Rating>;
