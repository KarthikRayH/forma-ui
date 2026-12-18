"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slider as S } from "radix-ui";
/** Adjust a value using arrow keys or touch. */
export const Slider = React.forwardRef<
  HTMLSpanElement,
  S.SliderProps & { labels?: string[] }
>(function Slider(
  {
    className,
    min = 0,
    max = 100,
    labels = ["Value"],
    defaultValue = [min],
    ...props
  },
  ref,
) {
  return (
    <S.Root
      min={min}
      max={max}
      defaultValue={defaultValue}
      {...props}
      ref={ref}
      className={cn("fu-slider", className)}
    >
      <S.Track className="fu-track">
        <S.Range />
      </S.Track>
      {(props.value ?? defaultValue).map((_, i) => (
        <S.Thumb key={i} aria-label={props["aria-label"] ?? labels[i]} />
      ))}
    </S.Root>
  );
});
export type SliderProps = React.ComponentPropsWithoutRef<typeof Slider>;
