"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slider as S } from "radix-ui";
/** Adjust two bounds using arrow keys or touch. */
export const RangeSlider = React.forwardRef<
  HTMLSpanElement,
  S.SliderProps & { labels?: string[] }
>(function RangeSlider(
  {
    className,
    min = 0,
    max = 100,
    labels = ["Minimum", "Maximum"],
    defaultValue = [min, max],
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
export type RangeSliderProps = React.ComponentPropsWithoutRef<
  typeof RangeSlider
>;
